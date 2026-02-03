//Append things
//creating new elment
// document.createElement('h1')
// console.log(h1);

// let btn = document.querySelector('button');
// btn.addEventListener('click',function(){
//        var div = document.createElement('div')
//        div.innerHTML = "Created a Div Tag";
//        console.log(div);
// });

//append child 

// let btn = document.querySelector('button');
// let main = document.querySelector('main');
// btn.addEventListener('click', function () {
//     let div = document.createElement('div');
//     var x = Math.floor(Math.random() * 100);
//     var y = Math.floor(Math.random() * 100);
//     var r = Math.floor(Math.random()*360);
//     var c1 =  Math.floor(Math.random()*256);
//     var c2 =  Math.floor(Math.random()*256);
//     var c3 =  Math.floor(Math.random()*256);
//     div.style.height = "100px"
//     div.style.width = "100px"
//     div.style.borderRadius = "10px";
//     div.style.background = `rgb(${c1},${c2},${c3})`
//     div.style.position = "absolute"
//     div.style.left=x+"%";
//     div.style.top=y+"%";
//     div.style.rotate=r+"deg";

//     main.appendChild(div)
// })


const arr = [
    "😀", "😊", "😂", "😍", "😎", "🤔", "😴", "😭", "😡", "😱",
    "👍", "👎", "👏", "🙏", "🙌", "💪", "🤝", "👋",
    "❤️", "💔", "💙", "✨", "🔥", "💯", "⚡",
    "🎉", "🎯", "🏆", "🚀",
    "📌", "📎", "📅", "📈", "📉", "📊",
    "🔔", "🔑", "💡", "📦", "💻"
];

let btn = document.querySelector('button');
let main = document.querySelector('main');

btn.addEventListener('click', function () {
    let h1 = document.createElement('h1');
    let a = Math.floor(Math.random() * arr.length);
    let x = Math.floor(Math.random() * 80);
    let y = Math.floor(Math.random() * 80);
    let r = Math.floor(Math.random() * 360);
    let scl = Math.floor(Math.random() * 3);
    h1.style.top = x + "%"
    h1.style.left = y + "%"
    h1.style.rotate = r + "deg"
    h1.style.scale = scl
    h1.style.position = "absolute"

    h1.innerHTML = arr[a];


    main.appendChild(h1);
})
