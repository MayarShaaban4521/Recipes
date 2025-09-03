import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import { useParams } from 'react-router';


export default function Details() {
  
    let {id} = useParams()
    
 function getDetails() {
   return axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
 }

  let {data,isLoading} = useQuery({
    queryKey:["meal",id],
    queryFn: getDetails
  })

 let meal = data?.data.meals[0];
 if(meal){
    return(
    <>
    <div>
        <h1 className='text-4xl font-bold mt-3'>{meal.strMeal}</h1>
    </div>
    <div className='flex flex-wrap'>
      <div className='md:w-[33.333%] my-5'>
        <img src={meal.strMealThumb} className='w-full rounded-2xl'/>
      </div>
      <div className='md:w-[33.333%] my-5'>
        <p className='px-5'>
            {meal.strInstructions}
        </p>
      </div>
      <div className='md:w-[33.333%] my-5 bg-white max-h-fit p-3 rounded-2xl'>
        <h3 className='border-b-2 bg- p-2 border-gray-400'>
            Ingredients
        </h3>
        <div>
            <li className='flex justify-between border-b-2 border-gray-300 px-2 pb-3 my-3'>
                <h5>{meal.strIngredient1}</h5>
                <span>{meal.strMeasure1}</span>
            </li>
            <li className='flex justify-between border-b-2 border-gray-300 px-2 pb-3 my-3'>
                <h5>{meal.strIngredient2}</h5>
                <span>{meal.strMeasure2}</span>
            </li>
            <li className='flex justify-between border-b-2 border-gray-300 px-2 pb-3 my-3'>
                <h5>{meal.strIngredient3}</h5>
                <span>{meal.strMeasure3}</span>
            </li>
            <li className='flex justify-between border-b-2 border-gray-300 px-2 pb-3 my-3'>
                <h5>{meal.strIngredient4}</h5>
                <span>{meal.strMeasure4}</span>
            </li>
            <li className='flex justify-between border-b-2 border-gray-300 px-2 pb-3 my-3'>
                <h5>{meal.strIngredient5}</h5>
                <span>{meal.strMeasure5}</span>
            </li>
            <li className='flex justify-between border-b-2 border-gray-300 px-2 pb-3 my-3'>
                <h5>{meal.strIngredient6}</h5>
                <span>{meal.strMeasure6}</span>
            </li>
            <li className='flex justify-between border-b-2 border-gray-300 px-2 pb-3 my-3'>
                <h5>{meal.strIngredient7}</h5>
                <span>{meal.strMeasure7}</span>
            </li>
            <li className='flex justify-between border-b-2 border-gray-300 px-2 pb-3 my-3'>
                <h5>{meal.strIngredient8}</h5>
                <span>{meal.strMeasure8}</span>
            </li>
            <li className='flex justify-between border-b-2 border-gray-300 px-2 pb-3 my-3'>
                <h5>{meal.strIngredient9}</h5>
                <span>{meal.strMeasure9}</span>
            </li>
            <li className='flex justify-between border-b-2 border-gray-300 px-2 pb-3 my-3'>
                <h5>{meal.strIngredient10}</h5>
                <span>{meal.strMeasure10}</span>
            </li>
        </div>
      </div>
    </div>
    
    </>
    )
 }
  

}
