import Title from "./Title";
import Description from "./Description";

const Content = (props) => {
  return (
    <div className="grey-box">
      <Title title={props.title} />
      <Description description={props.description} />
    </div>
  );
};

export default Content;
