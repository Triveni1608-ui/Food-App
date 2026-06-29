import User from './User'
import UserClass from './UserClass';
const AboutComponent = () => {
    return <div>
        <h1>About Page</h1>
        <User name="Triveni (Functional)" location="Pune"/>
        <UserClass name="Triveni (Class)" location="Pune"/>
    </div>
}

export default AboutComponent;