const Header = (props) => {
    return (
        <>
            <h2>{props.course}</h2>
        </>
    )
}

const Part = (props) => {
    return (
        <>
            <p>
                {props.name} {props.exercises}
            </p>
        </>
    )
}

const Content = (props) => {
    return (
        <div>
            {
                props.parts.map((part, i) => (
                    <Part key={i} name={part.name} exercises={part.exercises} />
                ))
            }
        </div>
    )
}

const Total = (props) => {
    return (
        <div>
            <b>Total    of exercises {props.parts.reduce((sum, part) => sum + part.exercises, 0)}</b>
        </div>
    )
}

const Course = ({course}) => {
    return (
        <div>
            <Header course={course.name} />
            <Content parts={course.parts} />
            <Total parts={course.parts} />
        </div>
    )
}

export default Course