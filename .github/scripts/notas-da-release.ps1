param(
    [Parameter(Mandatory = $true)][string]$Versao,
    [string]$Changelog = 'CHANGELOG.md',
    [string]$Cargo = 'native/Cargo.toml',
    [string]$Recurso = 'native/app/app.rc',
    [string]$Manifesto = 'native/app/app.manifest',
    [string]$Sha256 = '',
    [string]$Saida = ''
)

$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding $false

function Get-CaminhoCompleto([string]$Caminho) {
    $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($Caminho)
}

function Read-Texto([string]$Caminho) {
    if (-not (Test-Path -LiteralPath $Caminho -PathType Leaf)) {
        throw "Arquivo não encontrado: $Caminho"
    }
    [System.IO.File]::ReadAllText((Get-CaminhoCompleto $Caminho), $utf8)
}

$Versao = $Versao -replace '^refs/tags/', '' -replace '^v', ''
if ($Versao -notmatch '^\d+\.\d+\.\d+$') {
    throw "Versão inválida: '$Versao'. A tag precisa ter o formato vX.Y.Z."
}

$pacote = [regex]::Match((Read-Texto $Cargo), '(?ms)^\[workspace\.package\][ \t]*\r?$(.*?)(?=^\[|\z)')
$versaoCargo = [regex]::Match($pacote.Groups[1].Value, '(?m)^[ \t]*version[ \t]*=[ \t]*"([^"]+)"').Groups[1].Value
if ($versaoCargo -ne $Versao) {
    throw "A tag é v$Versao, mas o [workspace.package] de $Cargo está com version = '$versaoCargo'."
}

if (Test-Path -LiteralPath $Recurso -PathType Leaf) {
    $rc = Read-Texto $Recurso
    $numerica = ($Versao -replace '\.', ',') + ',0'
    foreach ($campo in 'FILEVERSION', 'PRODUCTVERSION') {
        $achado = [regex]::Match($rc, '(?m)^[ \t]*' + $campo + '[ \t]+([0-9, \t]+?)[ \t]*\r?$')
        if ($achado.Success -and ($achado.Groups[1].Value -replace '\s', '') -ne $numerica) {
            throw "O $campo de $Recurso não corresponde à versão $Versao (esperado $numerica)."
        }
    }
    foreach ($achado in [regex]::Matches($rc, 'VALUE[ \t]+"(FileVersion|ProductVersion)"[ \t]*,[ \t]*"([^"]*)"')) {
        if ($achado.Groups[2].Value -ne "$Versao.0") {
            throw "O $($achado.Groups[1].Value) de $Recurso é '$($achado.Groups[2].Value)', mas a versão é $Versao.0."
        }
    }
}

if (Test-Path -LiteralPath $Manifesto -PathType Leaf) {
    $identidade = [regex]::Match((Read-Texto $Manifesto), '<assemblyIdentity\b[^>]*?\bversion="([^"]*)"')
    if ($identidade.Success -and $identidade.Groups[1].Value -ne "$Versao.0") {
        throw "O assemblyIdentity de $Manifesto está com version='$($identidade.Groups[1].Value)', mas a versão é $Versao.0."
    }
}

$linhas = (Read-Texto $Changelog) -split '\r?\n'
$cabecalho = '^##[ \t]+\[' + [regex]::Escape($Versao) + '\]'
$inicio = -1
for ($i = 0; $i -lt $linhas.Length; $i++) {
    if ($linhas[$i] -match $cabecalho) {
        $inicio = $i
        break
    }
}
if ($inicio -lt 0) {
    throw "O $Changelog não tem a seção ## [$Versao]. Registre as mudanças da versão antes de criar a tag."
}

$fim = $linhas.Length
for ($i = $inicio + 1; $i -lt $linhas.Length; $i++) {
    if ($linhas[$i] -match '^##[ \t]' -or $linhas[$i] -match '^\[[^\]]+\]:[ \t]' -or $linhas[$i] -match '^-{3,}[ \t]*$') {
        $fim = $i
        break
    }
}

function Get-Aparado([System.Collections.Generic.List[string]]$Lista) {
    while ($Lista.Count -gt 0 -and [string]::IsNullOrWhiteSpace($Lista[0])) {
        $Lista.RemoveAt(0)
    }
    while ($Lista.Count -gt 0 -and [string]::IsNullOrWhiteSpace($Lista[$Lista.Count - 1])) {
        $Lista.RemoveAt($Lista.Count - 1)
    }
    , $Lista
}

$secao = [System.Collections.Generic.List[string]]::new()
for ($i = $inicio + 1; $i -lt $fim; $i++) {
    $secao.Add($linhas[$i])
}
$secao = Get-Aparado $secao
if ($secao.Count -eq 0) {
    throw "A seção ## [$Versao] do $Changelog está vazia."
}

$destaques = [System.Collections.Generic.List[string]]::new()
$dentro = $false
foreach ($linha in $secao) {
    if ($linha -match '^###[ \t]') {
        $dentro = $linha -match '^###[ \t]+Destaques[ \t]*$'
        continue
    }
    if ($dentro) {
        $destaques.Add($linha)
    }
}
$destaques = Get-Aparado $destaques

$notas = [System.Collections.Generic.List[string]]::new()
$notas.Add('Resolve sistemas lineares 2×2 e 3×3 com frações exatas e mostra o sistema num gráfico animado.')
if ($Sha256) {
    $notas.Add('')
    $notas.Add((Read-Texto $Sha256).TrimEnd())
}
$notas.Add('')
if ($destaques.Count -gt 0) {
    $notas.Add('**Destaques**')
    $notas.AddRange($destaques)
} else {
    $notas.AddRange($secao)
}

if ($env:GITHUB_SERVER_URL -and $env:GITHUB_REPOSITORY) {
    $base = "$env:GITHUB_SERVER_URL/$env:GITHUB_REPOSITORY/blob/v$Versao"
    $notas.Add('')
    $notas.Add("[Como instalar e conferir o SHA-256]($base/docs/pt-BR/INSTALANDO.md) · [How to install and check it]($base/docs/INSTALL.md) · [Histórico completo]($base/CHANGELOG.md)")
}

$texto = ($notas -join "`n") + "`n"
if ($Saida) {
    $arquivo = Get-CaminhoCompleto $Saida
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $arquivo) | Out-Null
    [System.IO.File]::WriteAllText($arquivo, $texto, $utf8)
}
Write-Output $texto
