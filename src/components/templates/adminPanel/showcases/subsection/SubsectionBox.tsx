"use client"
import { useParams } from 'next/navigation'
import SubsectionList from './subsectionList';

const SubsectionBox = () => {
    const params = useParams();
    const showcaseId = params?.id as string;

    return <SubsectionList showcaseId={showcaseId} />;
}

export default SubsectionBox