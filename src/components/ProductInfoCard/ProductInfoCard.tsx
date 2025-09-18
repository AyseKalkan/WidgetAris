
import PropTypes from "prop-types";
import { Label } from "../Label";
import "./style.css";

interface Props {
  className: any;
  rNGRseliClassName: any;
  labelText: string;
  labelText1: string;
  labelText2: string;
  labelText3: string;
  imageUrl?: string;
}

export const ProductInfoCard = ({
  className,
  rNGRseliClassName,
  labelText = "Header",
  labelText1 = "Product Code",
  labelText2 = "Description",
  labelText3 = "Fiyat",
  imageUrl,
}: Props): JSX.Element => {
  return (
    <div className={`product-info-card ${className}`}>
      <div
        className={`r-n-g-rseli ${rNGRseliClassName}`}
        style={imageUrl ? { backgroundImage: `url(${imageUrl})` } : undefined}
      />

      <div className="frame-product-info-card">
        <div className="r-n-bilgileri">
          <Label
            bold="off"
            className="label-instance-product-info-card"
            color="black"
            divClassName="design-component-instance-node-product-info-card"
            size="medium"
            spacing="on"
            stroke="off"
            text={labelText}
            version="primary"
            withLeftIcon={false}
            withRightIcon={false}
          />
          <Label
            bold="off"
            className="label-instance-product-info-card"
            color="black"
            divClassName="label-2-product-info-card"
            size="medium"
            spacing="on"
            stroke="off"
            text={labelText1}
            version="primary"
            withLeftIcon={false}
            withRightIcon={false}
          />
          <Label
            bold="off"
            className="label-3-product-info-card"
            color="black"
            divClassName="label-2-product-info-card"
            size="medium"
            spacing="on"
            stroke="off"
            text={labelText2}
            version="primary"
            withLeftIcon={false}
            withRightIcon={false}
          />
        </div>
        {labelText3 && (
          <Label
            bold="on"
            className="label-4-product-info-card"
            color="green"
            divClassName="label-5-product-info-card"
            size="medium"
            spacing="on"
            stroke="on"
            text={labelText3}
            version="primary"
            withLeftIcon={false}
            withRightIcon={false}
          />
        )}
      </div>
    </div>
  );
};

ProductInfoCard.propTypes = {
  labelText: PropTypes.string,
  labelText1: PropTypes.string,
  labelText2: PropTypes.string,
  labelText3: PropTypes.string,
};
