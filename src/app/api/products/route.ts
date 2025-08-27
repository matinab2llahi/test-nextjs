export async function GET() {
    const request = await fetch("https://jsonplaceholder.typicode.com/posts")
    const data = await request.json()
    return new Response(JSON.stringify(data) , {status : 200 , headers : {"Content-Type": "application/json"}})
}