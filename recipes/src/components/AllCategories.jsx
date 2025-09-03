import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'
import { useSearchParams } from 'react-router'
import { Link } from 'react-router'




export default function AllCategories() {


 function getAllCategories() {
   return axios.get("https://www.themealdb.com/api/json/v1/1/list.php?c=list")
 }

let {data,error,isError,isLoading} = useQuery({
    queryKey:["allcategory"],
    queryFn: getAllCategories,
    select: (data)=>data.data.meals //تحفة
})


   let [searchParams] = useSearchParams()

   let category = searchParams.get('c')
   console.log(category);

   category = category?category:"Beef"
   



 if(data){
    return (
      <>
      <div className='flex flex-wrap my-5 gap-4 w-[95%]'>
       {data.map((meal)=> <Link key={meal.strCategory} to={ `?c=${meal.strCategory}`} className={`${category==meal.strCategory?"bg-amber-500":"bg-amber-50"} border-2 rounded-2xl p-3 hover:bg-amber-500`}>{meal.strCategory}</Link>)}
      </div>
      </>
    )
 }

 if(isLoading){
    return(
        <div className='flex justify-center items-center h-screen'>
        <h1 className='flex items-center text-6xl font-extralight text-amber-700 '>
            L<span className="loader"></span>ading ...
        </h1>
        </div>
    )
 }





  
}
