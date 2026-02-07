const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 650;
canvas.height = 380;

class Snake{
    constructor(position,radio,color,velocity,context){
        this.position = position;
        this.radio = radio;
        this.color = color;
        this.velocity = velocity;
        this.context = context;
        this.rotation = 0;
        this.key = {
            A:false,
            D: false
        }
        this.keyboard();
    }

    drawCircle(x,y,radio,color){
         this.context.beginPath();
        this.context.arc(x,y,radio,0,2*Math.PI);
        this.context.fillStyle = color;
        this.context.fill();
        this.context.closePath();
        
    }
    
    drawHead(){
        this.drawCircle(this.position.x,this.position.y,this.radio, 
            this.color);

            this.drawCircle(this.position.x,this.position.y-9,this.radio-4, "white");
            this.drawCircle(this.position.x+1,this.position.y-9,this.radio-6,"black");
            this.drawCircle(this.position.x+3,this.position.y-8,this.radio-9,"white");

            this.drawCircle(this.position.x,this.position.y+9,this.radio-4, "white");
            this.drawCircle(this.position.x+1,this.position.y+9,this.radio-6,"black");
            this.drawCircle(this.position.x+3,this.position.y+8,this.radio-9,"white");
    }
    draw(){
        this.context.save();

        this.context.translate(this.position.x,this.position.y);
        this.context.rotate(this.rotation); 
        this.context.translate( -this.position.x, -this.position.y);
       this.drawHead();

       this.context.restore();
    }

    update(){
        this.draw();
        if(this.keys.A){
            this.rotation -=0.04;
        }
        if(this.keys.D){
            this.rotation += 0.04;
        }
    }
    keyboard(){
        document.addEventListener("keydown",(evt)=>{
            if(evt.key == "a" || evt.key == "A"){
                this.keys.A = true;
            }
            if(evt.key == "d" || evt.key == "D"){
                this.key.D = true;
            }
        });

        
        document.addEventListener("keyup",(evt)=>{
            if(evt.key == "a" || evt.key == "A"){
                this.keys.A = false;
            }
            if(evt.key == "d" || evt.key == "D"){
                this.key.D = false;
            }
        });
    }
}

const snake = new Snake({x:200,y:200},11,"#FEBA39",1.5,ctx);

function background(){

    ctx.fillStyle ="#1B1C30"
ctx.fillRect(0,0,canvas.width,canvas.height);
for(let i=0; i<canvas.height; i+=80){
    for(let j=0; j<canvas.width; j+=80){
        ctx.fillStyle = "#23253C";
        ctx.fillRect(j+10,i+10,70,70);
      }

    }
}

background();
snake.draw();

function update(){
    background();
    snake.update
    requestAnimationFrame(update);
}
update();
