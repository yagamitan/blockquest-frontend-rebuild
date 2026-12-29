import {useEffect,useState} from "react";
import {Link} from "react-router";
import { useLanguage } from "../language/language-hooks";
import { useAuth } from "../auth/auth-context";
import ExplorerFigure from "./ExplorerFigure";
import "./wardrobe.css";
export default function HomeLoadoutCard(){
 const {token}=useAuth(),{t}=useLanguage();
 const [data,setData]=useState(null);
 useEffect(()=>{if(!token)return;const c=new AbortController();
  fetch(import.meta.env.VITE_API+"/rpg",{headers:{Authorization:"Bearer "+token},signal:c.signal})
   .then(r=>r.ok?r.json():null).then(setData).catch(()=>{});return ()=>c.abort();
 },[token]);
 return <section className="home-loadout"><h3>{t("Explorer loadout")}</h3>
  {data&&<ExplorerFigure player={data.profile}/>}
  <p>{data?data.profile.owned.length+" "+t("items in your collection"):t("Manage your explorer and equipment in World Hall.")}</p>
  <Link to="/world?tab=wardrobe">{t("Open wardrobe")} →</Link>
 </section>;
}
