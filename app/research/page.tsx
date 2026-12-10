import {requireChatGPTUser} from '../chatgpt-auth';
import ResearchWorkspace from '../research-workspace';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'Research Desk | Sources & Notes'};
export const dynamic='force-dynamic';
export default async function Page(){await requireChatGPTUser('/research');return <ResearchWorkspace/>}
