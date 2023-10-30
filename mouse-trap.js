// let box, outSide = true, x, y, div, diametre = 50 , radius = diametre/2
// const createCircle = () => {
//     const create = () => {
//         div = document.createElement('div')
//         div.className = 'circle'
//         if (outSide) {
//             div.style.background = 'white'
//             div.style.left = x
//             div.style.top = y
//         } else {
//             div.style.background = 'var(--purple)'
//             div.style.left = x
//             div.style.top = y
//         }
//         document.body.appendChild(div)
//         outSide = true
//     }
//     document.addEventListener('click', (e) => create())
// }

// const moveCircle = () => {
//     const move = ({ clientX, clientY }) => {
//         document.querySelectorAll('.moved').forEach((element) => {
//             element.remove()
//         })
//         x = `${clientX - radius}px`
//         y = `${clientY - radius}px`
//         let circle = document.createElement('div')
//         circle.className = 'circle'
//         circle.classList.add('moved')
//         if (outSide) {
//             circle.style.background = 'white'
//         }else{
//             circle.style.background = 'var(--purple)'
//         }
//         circle.style.left = `${clientX - radius}px`
//         circle.style.top = `${clientY - radius}px`
//         document.body.appendChild(circle)
//     }
//     if (
//         clientX >= box.getBoundingClientRect().left + radius &&
//         clientX <= box.getBoundingClientRect().right - radius &&
//         clientY >= box.getBoundingClientRect().top + radius &&
//         clientY <= box.getBoundingClientRect().bottom - radius
//       ){
//         document.querySelector('.circle').style.background = 'var(--purple)'
//         outSide = false
//       }
//       if (!outSide) {
//         if (clientX - radius < box.getBoundingClientRect().left) {
//             circle.style.left = box.getBoundingClientRect().left + "px";
//             document.querySelector(".circle").style.background = "var(--purple)";
//           }
//           if (clientX + radius > box.getBoundingClientRect().right) {
//             circle.style.left = box.getBoundingClientRect().right - diametre + "px";
//             document.querySelector(".circle").style.background = "var(--purple)";
//           }
//           if (clientY - radius < box.getBoundingClientRect().top) {
//             circle.style.top = box.getBoundingClientRect().top + "px";
//             document.querySelector(".circle").style.background = "var(--purple)";
//           }
//           if (clientY + radius > box.getBoundingClientRect().bottom) {
//             circle.style.top = box.getBoundingClientRect().bottom - diametre + "px";
//             document.querySelector(".circle").style.background = "var(--purple)";
//           }
//       }
//     document.addEventListener('mousemove', (e) => move(e))
// }

// const setBox = () => {
//     let box = document.createElement('div')
//     box.className = 'box'
//     document.body.append(box)
// }

// export { setBox, createCircle, moveCircle }

let box;
let flag = true;
let x;
let y;
let circle;
export function createCircle() {
  addEventListener("click", function () {
    circle = document.createElement("div");
    circle.className = "circle";
    if (flag) {
      circle.style.background = "white";
      circle.style.left = x;
      circle.style.top = y;
    } else {
      circle.style.background = "var(--purple)";
      circle.style.left = x;
      circle.style.top = y;
    }
    document.body.appendChild(circle);
    flag = true;
  });
}
export function moveCircle() {
  addEventListener("mousemove", (e) => {
    document.querySelectorAll(".circleRem").forEach((elem) => {
      elem.remove();
    });
    x = e.clientX - 25 + "px";
    y = e.clientY - 25 + "px";
    let circle = document.createElement("div");
    circle.className = "circle";
    circle.classList.add("circleRem");
    if (flag) {
      circle.style.background = "white";
    } else {
      circle.style.background = "var(--purple)";
    }
    circle.style.left = e.clientX - 25 + "px";
    circle.style.top = e.clientY - 25 + "px";
    document.body.appendChild(circle);
    if (
      e.clientX >= box.getBoundingClientRect().left + 25 &&
      e.clientX <= box.getBoundingClientRect().right - 25 &&
      e.clientY >= box.getBoundingClientRect().top + 25 &&
      e.clientY <= box.getBoundingClientRect().bottom - 25
    ) {
      document.querySelector(".circle").style.background = "var(--purple)";
      flag = false;
    }
    if (!flag) {
      if (e.clientX - 25 < box.getBoundingClientRect().left) {
        circle.style.left = box.getBoundingClientRect().left + "px";
        document.querySelector(".circle").style.background = "var(--purple)";
      }
      if (e.clientX + 25 > box.getBoundingClientRect().right) {
        circle.style.left = box.getBoundingClientRect().right - 50 + "px";
        document.querySelector(".circle").style.background = "var(--purple)";
      }
      if (e.clientY - 25 < box.getBoundingClientRect().top) {
        circle.style.top = box.getBoundingClientRect().top + "px";
        document.querySelector(".circle").style.background = "var(--purple)";
      }
      if (e.clientY + 25 > box.getBoundingClientRect().bottom) {
        circle.style.top = box.getBoundingClientRect().bottom - 50 + "px";
        document.querySelector(".circle").style.background = "var(--purple)";
      }
    }
  });
}
export function setBox() {
  box = document.createElement("div");
  box.className = "box";
  document.body.appendChild(box);
  console.log(box.getBoundingClientRect().bottom);
}
