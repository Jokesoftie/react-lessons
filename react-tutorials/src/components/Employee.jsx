import React from 'react'

export default function Employee({name, age, level, id}) {
  return (
    <p>My name is {name}, i am {age} years old, i am a {level} and my id is {id}</p>
  )
}
