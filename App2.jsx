import Card from "./propsDrilling/components/Card"

const  App = () => {

const jobs = [
    {
        brandLogo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
        company: "Google",
        datePosted: "5 days ago",
        post: "Frontend Developer",
        tag1: "Full-time",
        tag2: "Junior Level",
        salary: "$35/hour",
        location: "Islamabad, Pakistan"
    },
    {
        brandLogo: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
        company: "Microsoft",
        datePosted: "10 days ago",
        post: "Software Engineer",
        tag1: "Full-time",
        tag2: "Mid Level",
        salary: "$45/hour",
        location: "Islamabad, Pakistan"
    },
    {
        brandLogo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
        company: "Amazon",
        datePosted: "2 weeks ago",
        post: "Backend Developer",
        tag1: "Full-time",
        tag2: "Senior Level",
        salary: "$55/hour",
        location: "Islamabad, Pakistan"
    },
    {
        brandLogo: "https://www.google.com/s2/favicons?domain=meta.com&sz=128",
        company: "Meta",
        datePosted: "3 days ago",
        post: "React Developer",
        tag1: "Part-time",
        tag2: "Junior Level",
        salary: "$40/hour",
        location: "Islamabad, Pakistan"
    },
    {
        brandLogo: "https://www.google.com/s2/favicons?domain=apple.com&sz=128",
        company: "Apple",
        datePosted: "1 week ago",
        post: "iOS Developer",
        tag1: "Full-time",
        tag2: "Mid Level",
        salary: "$50/hour",
        location: "Islamabad, Pakistan"
    },
    {
        brandLogo: "https://www.google.com/s2/favicons?domain=netflix.com&sz=128",
        company: "Netflix",
        datePosted: "4 weeks ago",
        post: "UI/UX Designer",
        tag1: "Full-time",
        tag2: "Senior Level",
        salary: "$60/hour",
        location: "Islamabad, Pakistan"
    },
    {
        brandLogo: "https://www.google.com/s2/favicons?domain=ibm.com&sz=128",
        company: "IBM",
        datePosted: "6 days ago",
        post: "Cloud Engineer",
        tag1: "Full-time",
        tag2: "Mid Level",
        salary: "$42/hour",
        location: "Islamabad, Pakistan"
    },
    {
        brandLogo: "https://www.google.com/s2/favicons?domain=oracle.com&sz=128",
        company: "Oracle",
        datePosted: "8 weeks ago",
        post: "Database Administrator",
        tag1: "Part-time",
        tag2: "Senior Level",
        salary: "$48/hour",
        location: "Islamabad, Pakistan"
    },
    {
        brandLogo: "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
        company: "Adobe",
        datePosted: "2 days ago",
        post: "Full Stack Developer",
        tag1: "Full-time",
        tag2: "Junior Level",
        salary: "$38/hour",
        location: "Islamabad, Pakistan"
    },
    {
        brandLogo: "https://www.google.com/s2/favicons?domain=nvidia.com&sz=128",
        company: "NVIDIA",
        datePosted: "10 weeks ago",
        post: "AI/ML Engineer",
        tag1: "Full-time",
        tag2: "Senior Level",
        salary: "$65/hour",
        location: "Islamabad, Pakistan"
    }
];

  return (
    <div className="parent">
      {jobs.map(function(elem, idx){
        console.log(idx);
        
        return <div key={idx}>
        <Card 
        brandLogo= {elem.brandLogo}
        company={elem.company}
        post={elem.post}
        datePosted= {elem.datePosted}
        tag1= {elem.tag1}
        tag2= {elem.tag2}
        salary= {elem.salary}
        location= {elem.location}
        />
        </div>
      })}


    </div>
  )  
}

export default App