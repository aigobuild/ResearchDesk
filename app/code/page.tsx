import { requireChatGPTUser } from '../chatgpt-auth';
import CodeWorkspace from '../code-workspace';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'DevSpace | Code & Design Workspace'};
export const dynamic='force-dynamic';
export default async function Page(){await requireChatGPTUser('/code');return <CodeWorkspace/>;}
