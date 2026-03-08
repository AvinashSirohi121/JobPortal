import { useState,useEffect, useRef } from "react"; 
import axios from "axios"
const LandingPage =()=>{
    const limit = 6;
    const [index,setIndex] = useState(0);
    const[jobDetails,setJobDetails] = useState([]);
    const[jobIds,setJobIds] = useState([]);
    const [dissableBtn, setDissabeleBtn] = useState(false);

    const lastCardRef = useRef(null);
      const prevCountRef = useRef(0);
    

   


    const getJobDetails =async()=>{
        try{
            const currentJobIdbatch = jobIds.slice(index,index+limit);
            console.log("currentJobIdbatch =>",currentJobIdbatch);

            const response =await Promise.allSettled(
                currentJobIdbatch.map((id)=>(
                   axios(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
                ))
            );

            let newJobs = response.filter(res =>res.status =="fulfilled").map(res =>res.value.data);
            console.log("newJobs =>",newJobs)
            if(newJobs == 0) setDissabeleBtn(true)

            setJobDetails(prevJobs =>[...prevJobs,...newJobs]);
            setIndex(prev =>prev+limit);

        }catch(error){
            console.error("Error in getJobDetails =>",error)
        }
    }

    const getTime=(time)=>{
        let date = new Date(time * 1000);
        return date.toLocaleString("en-IN",{timeZone:"Asia/Kolkata"});
        
    }

    useEffect(()=>{
         const getJobId =async()=>{
        try{
            const response = await axios("https://hacker-news.firebaseio.com/v0/jobstories.json");
            console.log("JobId response =>",response.data);
            setJobIds(response.data);

        }catch(error){
            console.error("Error in getJobId =>",error)
        }
    }

        getJobId()
    },[])

    useEffect(()=>{
        if(jobIds.length > 0 && index==0){
            getJobDetails();
        }
        
    },[jobIds])

    // Auto-scroll to first new job after load
  useEffect(() => {
    if (jobDetails.length > prevCountRef.current && prevCountRef.current > 0) {
      setTimeout(() => {
        lastCardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
    prevCountRef.current = jobDetails.length;
  }, [jobDetails]);


    return(
        <div className="mx-auto w-8/12  bg-gray-50">
            <div className="flex justify-between sticky top-0 z-50 bg-gray-50 py-[20px] px-[10px]">
                <p className="text-[30px] font-bold text-red-500">Hacker News Jobs Board</p>
                {dissableBtn==false && 
                <div className="flex gap-2 justify-center items-center">
                    <p>{jobDetails.length} Jobs Loaded</p>
                    <button 
                className="border border-gray-600 px-5 rounded-xl py-2 hover:border-gray-400"
                
                onClick={()=>getJobDetails()}>
                    Load more Jobs
                </button>
                </div>
                 }
            </div>
            
            <div className="mt-[40px] flex flex-col gap-3 py-[30px]">
            {jobDetails && jobDetails.map((job,i)=>(
                <div 
                 ref={i === jobDetails.length - 1 ? lastCardRef : null}
                className="bg-white border px-6 py-3 rounded-md"
                key={job.id}>
                    <a href={job.url} target="_blank" className="font-bold text-[15px]">{job.title}</a>
                    <p>By - {job.by} · Posted On - {getTime(job.time)} </p>
                </div>
            ))}
            </div>

        </div>
    )
}
export default LandingPage;
