const createCircle = () => {
    const create = ({ clientX, clientY }) => {
        let circle = document.createElement('div');
        circle.style.left = `${clientX - 25}px`;
        circle.style.top = `${clientY - 25}px`;
        circle.style.background = 'white';
        circle.className = 'circle';
        document.body.append(circle);
    };
    document.addEventListener('click', (e) => create(e));
};

const moveCircle = () => {
    const move = ({ clientX, clientY }) => {
        let circles = [...document.getElementsByClassName('circle')];
        let lastCircle = circles[circles.length - 1];
        if (!lastCircle) return;
        let box = document.querySelector('.box');
        let { top: circleTop, right: circleRight, bottom: circleBottom, left: circleLeft, width: circleWidth, height: circleHeight } = lastCircle.getBoundingClientRect();
        let { top: boxTop, right: boxRight, bottom: boxBottom, left: boxLeft } = box.getBoundingClientRect();
        let isInsideTheBox = circleTop >= boxTop && circleRight <= boxRight - 1 &&
                             circleBottom <= boxBottom - 1 && circleLeft >= boxLeft;
        if (isInsideTheBox) {
            lastCircle.style.left = `${Math.min(Math.max(clientX - circleWidth / 2, boxLeft + 1),
            boxRight - circleWidth - 1)}px`;
            lastCircle.style.top = `${Math.min(Math.max(clientY - circleHeight / 2, boxTop + 1),
            boxBottom - circleHeight - 1)}px`;
            lastCircle.style.background = 'var(--purple)';
        } else {
            lastCircle.style.left = `${clientX - 25}px`;
            lastCircle.style.top = `${clientY - 25}px`;
        }
    };
    document.addEventListener('mousemove', (e) => move(e));
};

const setBox = () => {
    let box = document.createElement('div');
    box.className = 'box';
    document.body.append(box);
};

export { setBox, createCircle, moveCircle };
