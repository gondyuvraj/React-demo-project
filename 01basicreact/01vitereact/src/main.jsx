import { createElement } from 'react'
import { createRoot } from 'react-dom/client'

function MyApp(){
  return (
    <div>
      <h1>Custome App</h1>
    </div>

  )
}
/*const reactElement={
    type: 'a',
    props:{
        href: 'https://google.com',
        terget: 'blank'
    },
    children: 'Click google'
} */

const anotherElement = (
  <a href="https://google.com" target='_blank'>Visit google</a>

)

const anotherUser = "react"

const reactElement = createElement(
  'a',
  {href: 'https://google.com',target: '_blank'},
  'click me to visit google',
  anotherUser
)

createRoot(document.getElementById('root')).render(
 
 anotherElement
)
