import {requireChatGPTUser} from '../chatgpt-auth';
import CanvasWorkspace from '../canvas-workspace';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'Fieldwork | Bot Planning Canvas'};
export const dynamic='force-dynamic';
export default async function Page(){await requireChatGPTUser('/canvas');return <CanvasWorkspace/>}
