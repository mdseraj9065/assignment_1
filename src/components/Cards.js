import {Card} from "./Card"

export function Cards(props){
    let jobsData = props.jobsData;
    // const [likedCourses, setLikedCourses] = useState([]);
    // const category = props.category;
    
    // function getAllCourses() {
    //     if(category === "All"){
    //         const allCourses = [];
    //         Object.values(courses).forEach(array => {
    //             array.forEach(ele => {
    //                 allCourses.push(ele)
    //             })
    //         })
    //         return allCourses;
    //     }else {
    //         return courses[category];
    //     }
    // } 

    // console.log("Get all course data is ", getAllCourses());
     
    return (
        <div className="flex flex-wrap justify-center gap-4 mb-4">
            {
                jobsData.map((course) => (
                    <Card key={course.id} jobData={course}/>
                ))
            }
        </div>
    )
}