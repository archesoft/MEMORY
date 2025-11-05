class GameScene extends Phaser.Scene {
    constructor(){
        super("Game")
    }

    preload(){
        //1.Загрузить бэкграунд
        this.load.image('bg', '../assets/sprites/background.jpg');
        this.load.image('rb', '../assets/sprites/рубушка_1.jpg')

    }

    create() {
        //2. Вывести бэкграунд
        this.add.sprite(config.width / 2, config.height / 2, 'bg');
        //вместо config можно использовать this.sys.game.config.width(height) / 2
        //или
        //let bg = this.add.sprite(0, 0, 'bg');
        // bg.setOrigin(0, 0);
        // or this.add.sprite(0, 0, 'bg').setOrigin(0, 0);
        
        let positions = this.getCardsPositions();
        for(let position of positions){
            this.add.sprite(position.x, position.y, 'rb').setOrigin(0, 0);
        }  
    }

    getCardsPositions() {
        let positions = [];
        let cardTexture = this.textures.get('rb').getSourceImage();//получаем доступ к объекту карты (рубашки)
        let cardWidth = cardTexture.width + 4;
        let cardHeight = cardTexture.height + 4;
        let offsetX = (this.sys.game.config.width - cardWidth * config.cols) / 2;
        let offsetY = (this.sys.game.config.height - cardHeight * config.rows) / 2;
    
        for(let row = 0; row < config.rows; row++) {
            for(let col = 0; col < config.cols; col++){
                positions.push({
                    x: offsetX + col * cardWidth,
                    y: offsetY + row *cardHeight,
                })
            }
        }
        return positions;

    }
}

scene.preload = function(){

}

scene.create = function(){

}

scene.getCardsPositions = function(){
    
}
let config = {
    type: Phaser.AUTO, //webgl or canvas
    width: 2000,
    height: 1176,
    rows:2,//сомнительно что roes cols должны быть в настройках игры
    cols: 5,
    scene: scene
}

let game = new Phaser.Game(config);