export default async function ProductItemPage({params } : {params : Promise<{id : string}>}) {
    const {id} = await params;
    const response = await fetch(`http://localhost:3000/api/products/${id}`);
    const item = await response.json();
    return(
        <section className={"flex flex-col gap-4 items-center mx-10"}>
            <span>
                ID : {item.id}
            </span>
            <span>
                Title : {item.title}
            </span>
            <span>
                body : {item.body}
            </span>
        </section>
    )
}