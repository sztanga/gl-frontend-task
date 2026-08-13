<?php

$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$file = __DIR__.$path;

function getSharedAssetContentType(string $file): string
{
    return match (pathinfo($file, PATHINFO_EXTENSION)) {
        'css' => 'text/css; charset=UTF-8',
        'png' => 'image/png',
        'svg' => 'image/svg+xml',
        'webp' => 'image/webp',
        'woff2' => 'font/woff2',
        default => mime_content_type($file) ?: 'application/octet-stream',
    };
}

if ($path !== '/' && is_file($file)) {
    return false;
}

$sharedPublicDir = getenv('SHARED_PUBLIC_DIR') ?: __DIR__.'/../../public-shared';
$sharedFile = realpath($sharedPublicDir.$path);
$sharedRoot = realpath($sharedPublicDir);

if (
    $path !== '/'
    && $sharedFile !== false
    && $sharedRoot !== false
    && str_starts_with($sharedFile, $sharedRoot.DIRECTORY_SEPARATOR)
    && is_file($sharedFile)
) {
    header('Content-Type: '.getSharedAssetContentType($sharedFile));
    header('Content-Length: '.filesize($sharedFile));
    readfile($sharedFile);
    return true;
}

if (preg_match('#^/(fonts|images|styles)/#', $path) === 1) {
    http_response_code(404);
    header('Content-Type: text/plain; charset=UTF-8');
    echo 'Asset not found.';
    return true;
}

require __DIR__.'/index.php';
