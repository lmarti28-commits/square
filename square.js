let squareArea = document.querySelector("#squaregamearea");
let squareCount = parseInt(Math.random()*21)+30; //30-50


for (let i=0;i<squareCount;i++){
    let square=document.createElement("div");
    square.className = "square";
    square.style.backgroundColor= "#FF0000";
    square.style.top = parseInt(Math.random()* (300-50))+"px";
    square.style.left = parseInt(Math.random()* (700-50)) + "px";
    squareArea.append(square);
}
function getRanmdomColor(){ 
    let possibleLetters = "0123456789ABCDEF";
    let color = "";
    for(let i = 0; i <6; i++){
        let position = parseInt(Math.random()*possibleLetters.length)
        color+=possibleLetters.Letters.charAT(position); 
    }
    return color; 
}
function addSquare(){
    let square = document.createElement("div";
        square.classname = "square";
        square.style.backgroundcolor= getRandomColor();
    let size = parseInt(Math.random)()*(55-45+1)+45
    square.style.width = size + "px";
    square.style.height = size +"px"; 
    // check
    square.style.top = parseInh(Math.random()*(300 - size) + "px";
    square.style.left = parseInt(Math.random)()*(700 - size) +"px";
    topZindex++; 
    square.style.zindex = topZindex; topZindex; 
    square.oneclick = squareClick;
    squareArea.appendChild(square);
function changeColors(){
    let squares = document.querySelector("square");
    for (let i = 0; i < square.length; i++){
        squares[i].style.backgroundColor = getRandomColor()
    }
}
function sqaureClick(){
    if (parseInt(this.style.zIndex) = topZindex){
        squareArea.removeChild(this);
        let squares = document.querySelectorAll(".square ");
        topZIndex = O;
        for(let i = 0; i < squares.length; i++){
            if (parseInt(squares[i].stlye.zIndex) > topZindex) { 
                topZIndex = parseInt(squares[i].style.zindex){
                    topZindex= parseInt(squares[i].stylezIndex);
                }
            }
        } else {
            topZIndex++;
            this.style.zIndex = topZindex;
        }
    }
function pageLoad(){
    let squareCount = parseInt(Math.random()*21+30;
for (let i = 0; i <squareCount; i++){
    addSquare();
}
document.querySelector("add").onclick=addSquare;
document.querySelector("chage").onClick = changeColors;
}