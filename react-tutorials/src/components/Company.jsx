import React from 'react'

export default function Company({data}) {
  return (
    <p>The name of the company is {data.name}, it was founded in year {data.year}, the numbers of employees is {data.noemployee}, i am in level {data.level}</p>
  )
}
