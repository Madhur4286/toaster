function createToaster(config) {

    let parent = document.createElement('div');
    parent.className = ` parent flex fixed flex-col gap-2 items-end pointer-events-none 
        ${config.positionX === 'right' ? 'right-5' : 'left-5'} 
        ${config.positionY === 'top' ? 'top-5' : 'bottom-5'}`;

    document.body.appendChild(parent);

    return function (notification) {

        let div = document.createElement('div');

        div.className = `
        ${config.theme === 'dark' ? 'text-white bg-gray-800' : 'text-gray-800 bg-white'}
        px-5 py-2 w-fit rounded shadow-lg`;

        div.innerText = notification;

        parent.appendChild(div);

        setTimeout(() => {
           document.querySelector(".parent").removeChild(div);
        }, config.duration * 1000);
    };
}

let toaster = createToaster({
    positionX: 'right',
    positionY: 'top',
    duration: 3,
    theme: 'dark',
});

toaster("This is a toast message!");
setTimeout(() => {
    toaster("This is a toast!");
}, 1000);
setTimeout(() => {
    toaster("This is a message!");
}, 2000);
