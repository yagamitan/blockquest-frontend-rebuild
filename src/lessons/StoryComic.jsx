import ComicFrame from "./ComicFrame";
import { getStoryDialogue } from "./storyDialogue";
import "./story-comic.css";
const first={bitcoin:5,ethereum:6,wallets:3,tokenomics:4,trading:7,networks:8};
const second={bitcoin:9,ethereum:10,wallets:11,tokenomics:12,trading:13,networks:14};
export default function StoryComic({path,lessonOrder,section}){
 if(!(path in first))return null;
 const isFirst=lessonOrder===first[path],isSecond=lessonOrder===second[path];
 if(!isFirst&&!isSecond)return null;
 const hasOriginal=path==="wallets"||path==="tokenomics";
 const original=isFirst&&hasOriginal&&section===0;
 const index=isFirst?(hasOriginal?section-1:section):(hasOriginal?7:6)+section;
 const dialogueIndex=isFirst?section:(hasOriginal?8:path==="networks"?5:6)+section;
 const dialogue=getStoryDialogue(path,dialogueIndex);
 if(!dialogue)return null;
 const image=original?"/images/lessons/"+(path==="wallets"?"wallet-exhibit-01.png":"tokenomics-observatory.png"):"/images/stories/"+path+"/"+index+".jpg";

 return <aside className="story-comic" aria-label="Story illustration and dialogue">
   <ComicFrame src={image} alt={"The BlockQuest team exploring "+path} dialogue={dialogue} />
 </aside>;
}
