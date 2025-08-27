import {ProductType} from "@/app/(pages)/products/page";

export async function GET(_request : Request , {params} : {params : Promise<{id : string}>}   ) {
    const {id} = await params
    const request = await fetch("http://localhost:3000/api/products")
    const data : ProductType[] = await request.json()
    const item = data.find((e)=>e.id === parseInt(id))
    return new Response(JSON.stringify(item) , {status : 200 , headers : {"Content-Type": "application/json"}})
}