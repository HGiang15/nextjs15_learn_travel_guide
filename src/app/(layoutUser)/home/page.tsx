import HeroSection from "@/components/pages/home/HeroSection";
import RoadSection from "@/components/pages/home/RoadSection";
import ViewSection from "@/components/pages/home/ViewSection";
import WorksSection from "@/components/pages/home/WorksSection";
import { Fragment } from "react";

export default function Home() {
    return (
        <Fragment>
            <HeroSection />
            <ViewSection />
            <WorksSection />
            <RoadSection />
        </Fragment>
    );
}
