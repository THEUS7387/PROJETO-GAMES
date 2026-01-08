//DOM

const x = document.querySelector('#x')
const btassettocorsa = document.querySelector('#btassettocorsa')
const btroblox = document.querySelector('#btroblox')
const btminecraft = document.querySelector('#btminecraft')

//Evento

btassettocorsa.addEventListener('click',assettocorsa)
btroblox.addEventListener('click',roblox)
btminecraft.addEventListener('click',minecraft)

//Funções

function assettocorsa(){
    x.src='Images/AssettoCorsa.jpg'
}

function roblox(){
    x.src='Images/Roblox.jpg'
}

function minecraft(){
    x.src='Images/Minecraft.jpg'
}
