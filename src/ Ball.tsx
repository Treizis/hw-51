interface BallProps {
    number: number;
}

const Ball = (props: BallProps) => {
    return (
        <div className={'ball'}>
            <p>{props.number}</p>
        </div>
    );
};

export default Ball;