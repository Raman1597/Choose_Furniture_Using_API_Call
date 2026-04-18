let furnitureData = [
  { name: "Sofa", price: "₹25,000", type: "Living Room" },
  { name: "Bed", price: "₹18,000", type: "Bedroom" },
  { name: "Dining Table", price: "₹12,000", type: "Dining" },
  { name: "Chair", price: "₹2,000", type: "Living Room" },
  { name: "Wardrobe", price: "₹15,000", type: "Bedroom" },
  { name: "Study Table", price: "₹6,000", type: "Study" },
  { name: "Bookshelf", price: "₹5,000", type: "Study" },
  { name: "TV Unit", price: "₹8,000", type: "Living Room" },
  { name: "Coffee Table", price: "₹4,000", type: "Living Room" },
  { name: "Side Table", price: "₹2,500", type: "Bedroom" },
  { name: "Dressing Table", price: "₹7,000", type: "Bedroom" },
  { name: "Recliner", price: "₹20,000", type: "Living Room" },
  { name: "Shoe Rack", price: "₹3,000", type: "Entrance" },
  { name: "Cupboard", price: "₹10,000", type: "Bedroom" },
  { name: "Bar Stool", price: "₹3,500", type: "Dining" },
  { name: "Office Chair", price: "₹6,500", type: "Study" },
  { name: "Bench", price: "₹4,500", type: "Outdoor" },
  { name: "Swing Chair", price: "₹9,000", type: "Outdoor" }
]

function displayData(data) {
  const container = document.getElementById('cardContainer')
  container.innerHTML = ''

  data.map(item => {
    const card = document.createElement('div')

    card.style.border = '1px solid black'
    card.style.padding = '10px'
    card.style.margin = '10px'
    card.style.width = '200px'
    card.style.display = 'inline-block'

    card.innerHTML = `
      <h3>${item.name}</h3>
      <p>Price: ${item.price}</p>
      <p>Type: ${item.type}</p>
    `

    container.appendChild(card)
  })
}

document.getElementById('search').addEventListener('input', function(e) {
  const value = e.target.value.toLowerCase()

  const filtered = furnitureData.filter(item =>
    item.name.toLowerCase().includes(value)
  )

  displayData(filtered)
})

displayData(furnitureData)