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
const names = document.getElementById("name")      // чекбокс "Название"
const titlesEl = document.getElementById("titles") // абзац под список названий

hasSeats.addEventListener('change', render)
filter.addEventListener('change', render)
names.addEventListener('change', showWorkshopTitles)

function getVisibleWorkshops() {
    return workshops.filter((workshop) => {
        return (!hasSeats.checked || workshop.places > 0)
            && (filter.value === '' || workshop.category === filter.value)
    })
}

function render() {
    workshopList.textContent = ''
    message.textContent = ''

    getVisibleWorkshops().forEach((workshop) => {
        const item = document.createElement('li')

        let status
        if (workshop.places <= 0) {
            status = 'Мест нет'
        }
        else {
            status = 'Мест: ' + workshop.places
        }

        item.textContent = workshop.title + ' (' + workshop.category + '). ' + status + '. '

        const button = document.createElement('button')
        button.textContent = 'Подробнее'
        button.addEventListener('click', () => {
            const found = workshops.find((w) => w.id === workshop.id)
            message.textContent = found.title + ': ' + found.description
        })

        item.append(button)
        workshopList.append(item)

        if (names.checked) {
            showWorkshopTitles()
        }
    })
}

function showWorkshopTitles() {
    if (!names.checked) {
        titlesEl.textContent = ''
        return
    }

    const titlesArray = getVisibleWorkshops().map((workshop) => workshop.title)

    if (titlesArray.length === 0) {
        titlesEl.textContent = 'Мастер-классы не найдены'
    }
    else {
        titlesEl.textContent = titlesArray.join(', ')
    }
}

render()