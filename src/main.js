import './style.css'

console.log('RockRoom.com Live - Development Server Running')

// Example of hot module replacement
if (import.meta.hot) {
  import.meta.hot.accept(() => {
    console.log('Hot module replacement active')
  })
}
