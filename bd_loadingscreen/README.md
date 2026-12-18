# bd_loadingscreen
This script was made for you by **BebikDEV**. We will be glad for any support on our **discord: https://discord.gg/4VwXy4aDBd**

![logoyoutubepozadi5](https://github.com/Bebicek/bd_loadingscreen/assets/133703817/b8686a19-f627-4b6c-8667-39ec6896eaeb)

**Voluntary support: https://ko-fi.com/bebikdev**

# How to Install
- Download file and drop in your “**resources**” folder
- Add to your **server.cfg** file:  ***ensure bd_loadingscreen***
- Install done. Have Fun !!

# Music
- Put your songs in the **song** folder
- Open **config.js** and set the file name and the name shown on screen for each song

# Staff Team
- Open **config.js**, the list is in `staff`. One line is one row of the Staff Team box
- `role` = the text under the name, `color` = the color of that text and of the icon
- `icon` = the icon in the circle. Available icons: `crown`, `briefcase`, `code`, `palette`, `shield`, `headset`, `gavel`, `wrench`, `video`, `star`, `gem`, `user`
- `names` = everyone who has that role. With more than one name, the row shows them one after another: the name fades out, the next one fades in
- Example with 3 owners: `names: ['Ali', 'Reza', 'Sara']`
- A picture instead of an icon: write `image: 'file.png'` instead of `icon` (the file goes in the **img** folder)
- An own icon or picture for one person: `names: [{ name: 'Ali', icon: 'star' }, { name: 'Reza', image: 'reza.png' }]`
- Add or remove lines to add or remove roles (keep the commas between the lines)
- The icons are from Lucide (https://lucide.dev), license in **LICENSE-lucide-icons.txt**

# Background video
- Put your video in the **video** folder and name it **bgvideo.webm** or **bgvideo.mp4** (if both exist, the .webm one is used)
- FiveM plays **.webm (VP8/VP9)** reliably. **.mp4 (H.264)** often does not play in game, so convert it to .webm if the background stays empty
- The video is muted, the music comes from the **song** folder
- If no video can be played, the reason is printed in the F8 console (look for `[bd_loadingscreen]`)

# Controls
- **Space** (Play/Stop music)
- **ArrowUp-Key** (Volume up)
- **ArrowDown-Key** (Volume down)
- **ArrowLeft-Key/ArrowRight-Key** (Changing music)

# Screenshot
![image](https://github.com/Bebicek/bd_loadingscreen/assets/133703817/c7ce2d81-b03f-44e2-9906-8388dfd00c23)


# Video
https://www.youtube.com/watch?v=OgyI1AqS8S4

Credits for video: **GamingCZE11**
