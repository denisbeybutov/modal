let fruits = [
    {id:1, title: 'Яблоки', price: 20, img: './images/apples.webp'},
    {id: 2, title: 'Апельсины', price: 30, img: './images/ap.webp'},
    {id: 3, title: 'Манго', price: 40, img: './images/mango.jpg'}
];

const priceModal = $.modal({
    title: 'Цена на товар',
    closable:  true,
    width: '200px',
    footerButtons: [
        {text: 'Закрыть', type: 'primary', handler(){
            priceModal.close();
        }}
    ]
});

const toHTML = (fruit) => { return `
            <div class="col">
                <div class="card" >
                    <img src="${fruit.img}" style="height:120px" class="card-img-top" >
                    <div class="card-body">
                      <h5 class="card-title">${fruit.title}</h5>
                      <a href="#" class="btn btn-primary" data-btn="price" data-id="${fruit.id}">посмотреть цену</a>
                      <a href="#" class="btn btn-danger" data-btn="remove" data-id=${fruit.id}>удалить</a>
                    </div>
                  </div>
            </div>`
}

function render(){
    const html = fruits.map(fruit => toHTML(fruit)).join(``);
    document.querySelector('#fruits').innerHTML = html;
}

render();

document.addEventListener('click', event => {
    event.preventDefault();
    const btnType = event.target.dataset.btn;
    const id = +event.target.dataset.id;
    const fruit = fruits.find(f => f.id === id);
    if(btnType === 'price') {
        
        priceModal.setContent(`
            <p>Цена на ${fruit.title}: ${fruit.price}$</p>
            `)
        priceModal.open();
        console.log(fruit)
    }
    else if(btnType === 'remove'){
        $.confirm({
            title: 'Вы уверены?',
            content: `<p>Вы удаляете фрукт ${fruit.title}</p>`
        }).then(()=>{
            console.log('remove')
            fruits = fruits.filter(f => f.id !== id)
            render()
        }).catch(()=>{
            console.log('cancel')
        })

    }
} )
