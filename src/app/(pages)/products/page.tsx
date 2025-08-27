import Link from "next/link";

export interface ProductType {
    id: number;
    title: string;
    body: string;
}

export default async function ProductsPage() {
    const response = await fetch('http://localhost:3000/api/products');
    const data  : ProductType[]= await response.json();

    return (
        <section className={"mx-10"}>
            <ul className={"flex flex-col gap-4"}>
                {
                    data.map((item) => {
                        return (
                            <li key={item.id} className={"flex flex-col"}>
                                <Link href={`/products/${item.id}`} className={"text-blue-600 hover:text-blue-800 text-[18px] font-bold mb-2"}>
                                    ID : {item.id}
                                </Link>
                                            <span className={"text-blue-400  font-medium mb-2"}>
                                    Title : {item.title}
                                </span>
                            </li>
                        )
                    })
                }
            </ul>
        </section>
    )
}