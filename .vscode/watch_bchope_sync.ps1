$origem = (Get-Location).Path
$destino = "G:\Meu Drive\[ BChope@ ]"
$pastaBuild = Join-Path $origem ".esphome\build"

Write-Host "Monitorando compilacoes do ESPHome em: $pastaBuild" -ForegroundColor Cyan

# Garante que a pasta .esphome\build existe antes de monitorar
if (-not (Test-Path $pastaBuild)) {
    New-Item -ItemType Directory -Path $pastaBuild -Force | Out-Null
}

$ultimaCopia = [DateTime]::MinValue

while ($true) {
    # Procura o firmware.bin gerado mais recentemente
    $bin = Get-ChildItem -Path $pastaBuild -Recurse -Filter "firmware.bin" -ErrorAction SilentlyContinue |
           Sort-Object LastWriteTime -Descending |
           Select-Object -First 1

    if ($bin -and $bin.LastWriteTime -gt $ultimaCopia) {
        # Evita disparar na inicializacao se o arquivo ja for antigo
        if ($ultimaCopia -ne [DateTime]::MinValue) {
            Start-Sleep -Seconds 2 # aguarda o ESPHome terminar de liberar os arquivos
            Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Nova compilacao detectada! Copiando para o Google Drive..." -ForegroundColor Green
            robocopy "$origem" "$destino" *.yaml *.h *.js /S /XD .git .vscode .idea .esphome docs old* /IS /IT /NP /R:2 /W:2
            Write-Host "[$(Get-Date -Format 'HH:mm:ss')] Copia concluida!" -ForegroundColor Green
        }
        $ultimaCopia = $bin.LastWriteTime
    }

    Start-Sleep -Seconds 3
}