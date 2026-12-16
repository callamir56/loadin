-- Looking for more free scripts? Check out our community : https://lxrdev.com/Community/free-scripts
-- Join our Discord : https://discord.com/invite/R9KgyCkXJp

fx_version 'cerulean'
description "Loadingscreen script by BebikDEV"
games { 'gta5' }
lua54 "yes"

author 'Bebik(digitalranger)'
description 'Discord : https://discord.gg/4VwXy4aDBd'
version '1.1.1'

loadscreen 'index.html'
loadscreen_manual_shutdown 'yes'
client_script 'client.lua'
server_script 'server.lua'
loadscreen_cursor 'yes'

files {
    'index.html',
    'config.js',
    'css/style.css',
    'script/main.js',
    'logo/logo.png',
    'fonts/*.woff2',
    'song/*',
    'video/*',
    '*.webm',
    '*.mp4',
    'img/*'


}
