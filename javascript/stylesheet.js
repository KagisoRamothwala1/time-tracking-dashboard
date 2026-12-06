let data = [   
]

const button = document.querySelectorAll(".Activity-Tracker_Options")

button.forEach(button => {
    button.addEventListener('click', () => {
        // activateClickedButton(button)
        const clickedOption = button.dataset.Option
       // renderCards(clickedOption)
    })
})