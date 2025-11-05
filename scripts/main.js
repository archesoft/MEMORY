let config = {
    type: Phaser.AUTO, //webgl or canvas
    width: 2000,
    height: 1176,
    rows:2,//сомнительно что roes cols должны быть в настройках игр
    cols: 5,
    scene: new GameScene()
}

let game = new Phaser.Game(config);