const workshops = [
    { id: 1, title: 'Скетчинг', category: 'Творчество', places: 3, description: 'Нарисуем городской пейзаж маркерами.' },
    { id: 2, title: 'Керамика', category: 'Творчество', places: 0, description: 'Сделаем небольшую чашку из глины.' },
    { id: 3, title: 'Роботехника', category: 'Техника', places: 4, description: 'Соберём робота, который объезжает препятствия.' },
    { id: 4, title: '3D-печать', category: 'Техника', places: 0, description: 'Подготовим модель и посмотрим, как её печатает принтер.' },
    { id: 5, title: 'Леттеринг', category: 'Творчество', places: 2, description: 'Подготовим модель и посмотрим, как её печатает принтер.' }
]

const message = document.getElementById("message")
const workshopList = document.getElementById("workshopList")
const hasSeats = document.getElementById("hasSeats")
const filter = document.getElementById("filter")

hasSeats.addEventListener('change', () => {
    const inStock = workshops.filter((product) => {
        return product.places > 0
    })
    render()
})

filter.addEventListener('change', render)

function render() {
    workshopList.textContent = ''
    message.textContent = ''

    workshops.filter((workshop) => {
        return (!hasSeats.checked || workshop.places > 0)
            && (filter.value === '' || workshop.category === filter.value)
    }).forEach((workshop) => {
        const item = document.createElement('li')
        let status
        if (workshop.places <= 0) {
            status = 'Мест нет'
        }
        else {
            status = 'Мест: ' + workshop.places
        }

        item.textContent = workshop.title + ' (' + workshop.category + '). ' + status + '.' 
        workshopList.append(item)

        const button = document.createElement('button')
        button.textContent = 'Подробнее'
        button.addEventListener('click', () => {
            const found = workshops.find((w) => w.id === workshop.id)
            message.textContent = found.title + ': ' + found.description
        })

        item.append(button)
    })
}

render()