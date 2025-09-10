import { HeaderProductProps } from "../../types";
import Button from "../button";

export default function HeaderProduct({ title, span, subtitle, buttonTitle } : HeaderProductProps) {

    return (
        <div className="header-product-container">
            <p className="subtitle">{subtitle}</p>
            <div className="flex-action">
                <h2>{title}<span>{span}</span></h2>
                {buttonTitle && (
                    <Button
                        title={buttonTitle}
                        color="vert"
                        type="link"
                        lien="#"
                        icon
                    />
                )}
            </div>
        </div>
    )
}
