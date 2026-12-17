let data = [   

  {
    "title": "Work",
    "timeframes": {
      "daily": {
        "current": 5,
        "previous": 7
      },
      "weekly": {
        "current": 32,
        "previous": 36
      },
      "monthly": {
        "current": 103,
        "previous": 128
      }
    }
  },
  {
    "title": "Play",
    "timeframes": {
      "daily": {
        "current": 1,
        "previous": 2
      },
      "weekly": {
        "current": 10,
        "previous": 8
      },
      "monthly": {
        "current": 23,
        "previous": 29
      }
    }
  },
  {
    "title": "Study",
    "timeframes": {
      "daily": {
        "current": 0,
        "previous": 1
      },
      "weekly": {
        "current": 4,
        "previous": 7
      },
      "monthly": {
        "current": 13,
        "previous": 19
      }
    }
  },
  {
    "title": "Exercise",
    "timeframes": {
      "daily": {
        "current": 1,
        "previous": 1
      },
      "weekly": {
        "current": 4,
        "previous": 5
      },
      "monthly": {
        "current": 11,
        "previous": 18
      }
    }
  },
  {
    "title": "Social",
    "timeframes": {
      "daily": {
        "current": 1,
        "previous": 3
      },
      "weekly": {
        "current": 5,
        "previous": 10
      },
      "monthly": {
        "current": 21,
        "previous": 23
      }
    }
  },
  {
    "title": "Self Care",
    "timeframes": {
      "daily": {
        "current": 0,
        "previous": 1
      },
      "weekly": {
        "current": 2,
        "previous": 2
      },
      "monthly": {
        "current": 7,
        "previous": 11
      }
    }
  }
]

const button = document.querySelectorAll('.Activity-Tracker_Option')

const activateClickedButton = (clickedButton) => {
    button.forEach(btn => {
        btn.classList.remove('active')
    })
    clickedButton.classList.add('active')
}

const classActivities =() => {
  //clear all activities from html 
  const activities = document.querySelectorAll('.Activity-Tracker_Activity')
  activities.forEach(activity => {
    activity.remove()
  })
}

const renderCards = (clickedOption) => {
  classActivities()
  const activityTracker = document.querySelector('div.Activity-Tracker_Cards')
  var smaller = clickedOption.trim().toLowerCase();

  const calcTimeframe = (option) => {
    if (option === 'daily') {
      return 'Yesterday'
    } else if (option === 'weekly') {
      return 'Last Week'
    }else if (option === 'monthly') {
      return 'Last Month'
    }
  }
    
    data.forEach(Activity => {
      const name = Activity.title
      const activityClass = name.toLowerCase().replace(' ', '-')
      const timeframeData = Activity.timeframes[smaller]
      const previousTimeframe = calcTimeframe(smaller)
      //here is the change
      const section = document.createElement('section')
      //const section = document.querySelector('section.Activity-Tracker')    WE STOPPED HERE FOR STRUCTURING THAT WAS OUT OF PLACE
      section.classList.add('.Activity-Tracker_Cards', activityClass)
      
      section.innerHTML = `
      <section class="Activity-Tracker_Activity">
      <div class="Acivity_Bg-work">
        <img src="./images/icon/icon-${activityClass}.svg" alt="${name}Icon">
      </div>
       
      <div class="Acivity_Info-container">
      <div class="Acivity_Info">
          <h2>
          ${name}
          </h2>
      </div>

      <div class="Acivity_img">
        <img src="./images/icon/icon-ellipsis.svg" alt="EllipsisIcon" class="Acivity_Ellipsis">
      </div>
  
      <div class="Acivity_Timeframe">
        <h3 class="Acivity_Current-Timeframe">
          ${timeframeData.current}hrs
        </h3>
      </div>
  
      <div class="Acivity_Previous-Timeframe">
        <p class="Time-window">${previousTimeframe}</p>
        <p> - </p>
        <p class="Time">${timeframeData.previous}hrs</p>
      </div>
        </div>
          </section>`

      // section.innerHTML = stringTOInject
      activityTracker.appendChild(section)
});

};

button.forEach(btn => {
  btn.addEventListener('click', () => {
    activateClickedButton(btn)
    const clickedOption = btn.dataset.option
    renderCards(clickedOption)
  })
})