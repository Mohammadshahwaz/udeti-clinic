'use client'

import React from 'react'

import UdetiSolution from '../../../views/website/home/solution' // jo file tumne views me banayi hai

import WhyUdeti from '../../../views/website/home/udeti' // jo file tumne views me banayi hai

import Choseplan from '../../../views/website/home/plan' // jo file tumne views me banayi hai

import Form from '../../../views/website/home/form' // jo file tumne views me banayi hai

import Aboutus from '../../../views/website/home/aboutus' // jo file tumne views me banayi hai

import Healthcare from '../../../views/website/home/healthcare' // jo file tumne views me banayi hai

import Testimonials from '../../../views/website/home/testimonials' // jo file tumne views me banayi hai

const SolutionPage = () => {
  return (
    <>
      <UdetiSolution />
      <WhyUdeti />
      <Choseplan />
      <Form />
      <Aboutus />
      <Healthcare />
      <Testimonials />
    </>
  )
}

export default SolutionPage
