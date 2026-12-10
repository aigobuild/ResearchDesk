import ResearchWorkspace from '../research-workspace';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'Research Desk | Sources & Notes'};
export const dynamic='force-static';
export default function Page(){return <ResearchWorkspace/>}
