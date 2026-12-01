<?php

declare(strict_types=1);

/**
 * Фронт-контроллер BookSpace.
 * Единственная точка входа: все запросы (кроме файлов из /public) приходят сюда.
 */

use BookSpace\Core\Auth;
use BookSpace\Core\Csrf;
use BookSpace\Core\Database;
use BookSpace\Core\HttpException;
use BookSpace\Core\Request;
use BookSpace\Core\Router;
use BookSpace\Core\Session;
use BookSpace\Core\View;

define('BASE_PATH', dirname(__DIR__));
define('APP_PATH', BASE_PATH . '/app');

// -----------------------------------------------------------------------------
//  Автозагрузка классов (пространство имён BookSpace\ -> каталог app/)
// -----------------------------------------------------------------------------
spl_autoload_register(static function (string $class): void {
    $prefix = 'BookSpace\\';
    if (!str_starts_with($class, $prefix)) {
        return;
    }

    $relative = substr($class, strlen($prefix));
    $parts    = explode('\\', $relative);
    $file     = array_pop($parts);

    $directory = '';
    foreach ($parts as $part) {
        $directory .= lcfirst($part) . '/';
    }

    $path = APP_PATH . '/' . $directory . $file . '.php';

    if (is_file($path)) {
        require $path;
    }
});

require APP_PATH . '/helpers.php';

// -----------------------------------------------------------------------------
//  Конфигурация и окружение
// -----------------------------------------------------------------------------
$config = require BASE_PATH . '/config/config.php';
$GLOBALS['bookspace_config'] = $config;

date_default_timezone_set($config['app']['timezone']);
mb_internal_encoding('UTF-8');

$isDebug = (bool)$config['app']['debug'];
error_reporting($isDebug ? E_ALL : E_ALL & ~E_DEPRECATED & ~E_NOTICE);
ini_set('display_errors', $isDebug ? '1' : '0');

// -----------------------------------------------------------------------------
//  Базовый путь (автоопределение: /bookspace/public при установке в подпапку)
// -----------------------------------------------------------------------------
$scriptDir = str_replace('\\', '/', dirname((string)($_SERVER['SCRIPT_NAME'] ?? '')));
$GLOBALS['bookspace_base_path'] = ($scriptDir === '/' || $scriptDir === '.') ? '' : rtrim($scriptDir, '/');

// -----------------------------------------------------------------------------
//  Сессия, шаблоны, подключение к БД
// -----------------------------------------------------------------------------
Session::start();
View::setBasePath(APP_PATH . '/views');

$request = Request::capture($GLOBALS['bookspace_base_path']);
$GLOBALS['bookspace_current_path'] = $request->path();

try {
    Database::connect($config['db']);

    // Защита от подделки межсайтовых запросов
    Csrf::verifyRequest($request);

    // Маршрутизация
    $router = new Router();
    (require BASE_PATH . '/config/routes.php')($router);

    $router->dispatch($request);
} catch (HttpException $e) {
    http_response_code($e->status);
    View::render('errors/http', [
        'title'   => 'Ошибка ' . $e->status,
        'status'  => $e->status,
        'heading' => $e->getMessage(),
        'text'    => match ($e->status) {
            403 => 'У вашей учётной записи нет прав для просмотра этого раздела.',
            404 => 'Проверьте адрес страницы или вернитесь в каталог.',
            405 => 'Возможно, страницу нужно открыть другим способом — например, через форму.',
            419 => 'Форма устарела. Обновите страницу и отправьте данные ещё раз.',
            default => 'Попробуйте повторить действие позже.',
        },
    ]);
} catch (PDOException | RuntimeException $e) {
    // Нет соединения с БД — показываем страницу с подсказками по запуску
    error_log('[BookSpace] ' . $e->getMessage());

    http_response_code(503);

    View::render('errors/database', [
        'title'  => 'Нет соединения с базой данных',
        'detail' => $isDebug ? $e->getMessage() : '',
    ]);
} catch (Throwable $e) {
    error_log('[BookSpace] ' . $e->getMessage() . ' in ' . $e->getFile() . ':' . $e->getLine());

    http_response_code(500);

    if ($isDebug) {
        echo '<pre style="padding:24px;font:14px/1.5 monospace;white-space:pre-wrap">';
        echo e($e->getMessage() . "\n\n" . $e->getFile() . ':' . $e->getLine() . "\n\n" . $e->getTraceAsString());
        echo '</pre>';
        exit;
    }

    View::render('errors/http', [
        'title'   => 'Ошибка сервера',
        'status'  => 500,
        'heading' => 'Внутренняя ошибка сервера',
        'text'    => 'Мы уже зафиксировали ошибку. Попробуйте обновить страницу.',
    ]);
}
