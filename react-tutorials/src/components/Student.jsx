import React from 'react'

export default function Student(msg) {
  return (
    <p>Hey, my name is {msg.firstname} {msg.lastname} and i am in {msg.dept} department</p>
  )
}
