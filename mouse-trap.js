export const setBox = () => {
    const body = document.querySelector('body');
    const box = document.createElement('div');
    box.className = 'box';
    body.append(box);
  };
  
  export const createCircle = () => {
    const body = document.body;
    const box = document.querySelector('.box');
    const { top, bottom, left, right } = box.getBoundingClientRect();
    const diameter = 50;
    const radius = diameter / 2;
  
    document.addEventListener('click', (e) => create(e));
    setTimeout(() => document.removeEventListener('click', create), 100);
  
    const create = ({ clientX, clientY }) => {
      const circle = document.createElement('div');
      circle.className = 'circle';
      body.append(circle);
      circle.style.top = `${clientY - radius}px`;
      circle.style.left = `${clientX - radius}px`;
      circle.style.background = 'white';
      const hasEntered = insideX(clientX) && insideY(clientY);
      if (hasEntered) {
        circle.style.background = 'var(--purple)';
      }
    };
  
    const insideX = (clientX) => clientX > left + radius && clientX < right - radius;
    const insideY = (clientY) => clientY > top + radius && clientY < bottom - radius;
  };
  
  export const moveCircle = () => {
    document.addEventListener('mousemove', (e) => move(e));
    setTimeout(() => document.removeEventListener('mousemove', move), 100);
  };
  
  const move = (e) => {
    const body = document.body;
    const box = document.querySelector('.box');
    const { top, bottom, left, right } = box.getBoundingClientRect();
    const diameter = 50;
    const radius = diameter / 2;
  
    const insideX = (clientX) => clientX > left + radius && clientX < right - radius;
    const insideY = (clientY) => clientY > top + radius && clientY < bottom - radius;
  
    const circles = [...document.getElementsByClassName('circle')];
    const circle = circles[circles.length - 1];
    if (!circle) return;
  
    const position = ({ clientX, clientY }, circle) => {
      const hasEntered = insideX(clientX) && insideY(clientY);
      if (hasEntered) {
        circle.style.background = 'var(--purple)';
      }
  
      if (insideY(clientY)) {
        circle.style.top = `${Math.min(clientY - radius, bottom - diameter)}px`;
      }
      if (insideX(clientX)) {
        circle.style.left = `${Math.min(clientX - radius, right - diameter)}px`;
      }
    };
  
    position(e, circle);
  };
  