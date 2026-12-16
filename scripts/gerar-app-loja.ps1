# Gera o AAB assinado para o Google Play, neste computador (16/12/2026).
#
# Na primeira vez cria a chave de upload em C:\Users\<voce>\gtorei-chave\upload.jks;
# nas seguintes usa a mesma. A senha e digitada aqui, so vive na memoria deste
# processo e nunca e gravada em arquivo nem passada na linha de comando.
#
# Uso: powershell -ExecutionPolicy Bypass -File scripts\gerar-app-loja.ps1 -Versao 1.0.0
#
# Texto sem acento de proposito: o PowerShell 5.1 le .ps1 sem BOM como ANSI.
param(
  [string]$Versao = '1.0.0',
  [string]$PastaDaChave = (Join-Path $env:USERPROFILE 'gtorei-chave'),
  [string]$Saida = '',
  [string]$AdmobAppId = ''
)
$ErrorActionPreference = 'Stop'

if ($Versao -notmatch '^\d+\.\d+\.\d+$') { throw "Versao '$Versao' fora do formato 1.2.3" }

$projeto = Split-Path -Parent $PSScriptRoot
# Na pasta do usuario, e nao em AppData\Local: o que o aplicativo do Claude grava
# la o Windows desvia para uma pasta so dele, e este script nao enxergava o JDK.
$ferramentas = Join-Path $env:USERPROFILE 'gtorei-android'
$env:JAVA_HOME = Join-Path $ferramentas 'jdk'
$env:ANDROID_HOME = Join-Path $ferramentas 'sdk'
$keytool = Join-Path $env:JAVA_HOME 'bin\keytool.exe'
$jarsigner = Join-Path $env:JAVA_HOME 'bin\jarsigner.exe'
if (-not (Test-Path $keytool)) { throw "JDK nao encontrado em $env:JAVA_HOME" }
if (-not $Saida) { $Saida = Join-Path (Split-Path -Parent $projeto) "GTORei-$Versao.aab" }

function Ler-Senha([string]$texto) {
  $segura = Read-Host $texto -AsSecureString
  $p = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($segura)
  try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($p) }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($p) }
}

function Conferir([string]$etapa) {
  if ($LASTEXITCODE -ne 0) { throw "Parou em: $etapa (codigo $LASTEXITCODE)" }
}

$chave = Join-Path $PastaDaChave 'upload.jks'
try {
  if (Test-Path $chave) {
    Write-Host "Usando a chave que ja existe: $chave" -ForegroundColor Cyan
    # ANDROID_KEYSTORE_PASSWORD ja definida (so nos testes do script) pula a pergunta
    if (-not $env:ANDROID_KEYSTORE_PASSWORD) { $env:ANDROID_KEYSTORE_PASSWORD = Ler-Senha 'Senha da chave' }
  } else {
    Write-Host 'Primeira vez: vamos criar a chave do app.' -ForegroundColor Cyan
    Write-Host 'Invente uma senha (6 ou mais caracteres, so letras e numeros) e guarde bem.'
    if (-not $env:ANDROID_KEYSTORE_PASSWORD) {
      $a = Ler-Senha 'Senha nova (nao aparece enquanto digita)'
      $b = Ler-Senha 'Digite a mesma senha de novo'
      if ($a -cne $b) { throw 'As duas senhas sao diferentes. Rode de novo.' }
      if ($a -notmatch '^[A-Za-z0-9]{6,}$') { throw 'Use 6 ou mais caracteres, so letras e numeros. Rode de novo.' }
      $env:ANDROID_KEYSTORE_PASSWORD = $a
    }
    New-Item -ItemType Directory -Force $PastaDaChave | Out-Null
    $ErrorActionPreference = 'Continue'
    & $keytool -genkeypair -keystore $chave -storetype PKCS12 -alias upload -keyalg RSA -keysize 2048 -validity 10000 -dname 'CN=GTORei, O=GTORei, C=BR' -storepass:env ANDROID_KEYSTORE_PASSWORD
    $ErrorActionPreference = 'Stop'
    Conferir 'criar a chave'
    Write-Host "Chave criada: $chave" -ForegroundColor Green
  }

  # Senha errada para aqui, antes dos minutos de build
  $ErrorActionPreference = 'Continue'
  & $keytool -list -keystore $chave -alias upload -storepass:env ANDROID_KEYSTORE_PASSWORD | Out-Null
  $ErrorActionPreference = 'Stop'
  Conferir 'abrir a chave (senha errada?)'

  $env:ANDROID_KEYSTORE_PATH = $chave
  $env:ANDROID_KEY_ALIAS = 'upload'
  $env:ANDROID_KEY_PASSWORD = $env:ANDROID_KEYSTORE_PASSWORD

  # O Gradle e o npm escrevem avisos no stderr; quem decide e o codigo de saida
  $ErrorActionPreference = 'Continue'
  Push-Location $projeto
  try {
    Write-Host '1/3 Montando o site dentro do app...' -ForegroundColor Cyan
    npm run build:app; Conferir 'build:app'
    Write-Host '2/3 Copiando para o projeto Android...' -ForegroundColor Cyan
    npx cap sync android; Conferir 'cap sync'
    Write-Host '3/3 Gerando e assinando o app (alguns minutos)...' -ForegroundColor Cyan
    # A loja exige numero maior a cada envio: ano, mes, dia e hora
    $opcoes = @('bundleRelease', '--no-daemon', "-PVERSION_CODE=$(Get-Date -Format 'yyMMddHH')", "-PVERSION_NAME=$Versao")
    if ($AdmobAppId) { $opcoes += "-PADMOB_APP_ID=$AdmobAppId" }
    Push-Location android
    try { & .\gradlew.bat @opcoes; Conferir 'bundleRelease' } finally { Pop-Location }
  } finally { Pop-Location }

  $aab = Join-Path $projeto 'android\app\build\outputs\bundle\release\app-release.aab'
  $conferencia = & $jarsigner -verify $aab | Out-String
  if ($conferencia -notmatch 'jar verified|jar verificado') { throw "O arquivo saiu sem assinatura valida: $conferencia" }
  $ErrorActionPreference = 'Stop'
  Copy-Item $aab $Saida -Force
  Write-Host ''
  Write-Host "PRONTO: $Saida" -ForegroundColor Green
  Write-Host 'Envie esse arquivo no Play Console, em Teste fechado.'
  Write-Host "Guarde uma copia de $chave e da senha num lugar seguro." -ForegroundColor Yellow
} finally {
  Remove-Item Env:ANDROID_KEYSTORE_PASSWORD, Env:ANDROID_KEY_PASSWORD -ErrorAction SilentlyContinue
}
