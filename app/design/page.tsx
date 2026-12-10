import { requireChatGPTUser } from '../chatgpt-auth';
import DesignStudio from '../design-studio';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'System Studio | Visual Design Workspace'};
export const dynamic='force-dynamic';
export default async function Page(){await requireChatGPTUser('/design');return <DesignStudio/>;}
