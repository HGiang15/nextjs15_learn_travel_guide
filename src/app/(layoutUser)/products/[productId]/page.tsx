import { use } from "react";
import ProductDetail from "@/components/pages/products/ProductDetail";

export default function ProductDetailsPage({ params }: { params: Promise<{ productId: string }> }) {
    const { productId } = use(params);

    return <ProductDetail productId={productId} />;
}
