
import { useState } from "react";
export default function Section9() {
    const [isToggled, setToggled] = useState(false);
    const toggleTrueFalse = () => setToggled(!isToggled);
    return (
      <>
        <section className="section-table spdt spdtb">
          <div className="container">
            <div className="heading align-center">
              <h2 className="heading-title">Full Plan Comparison</h2>
              <p className="heading-desc">Easy to switch, upgrade, or cancel at any time.</p>
            </div>
            <table className="full-plan table-responsive">
              <thead>
                <tr>
                  <th>Features</th>
                  <th>
                    <div className="name">Free</div>
                    <div className="price">$0/month</div>
                  </th>
                  <th>
                    <div className="name">Basic</div>
                    <div className="price">$9/month</div>
                  </th>
                  <th>
                    <div className="name">Pro</div>
                    <div className="price">$29/month</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={4} className="colspan-full">Pricing</td>
                </tr>
                <tr>
                  <td className="title" data-title="Features">Real-time team reports</td>
                  <td className="is-active" data-title="Free"><i className="las la-check" /></td>
                  <td className="is-active" data-title="Basic"><i className="las la-check" /></td>
                  <td className="is-active" data-title="Pro"><i className="las la-check" /></td>
                </tr>
                <tr>
                  <td className="title" data-title="Features">Easy-to-share results</td>
                  <td data-title="Free"><i className="las la-times" /></td>
                  <td className="is-active" data-title="Basic"><i className="las la-check" /></td>
                  <td className="is-active" data-title="Pro"><i className="las la-check" /></td>
                </tr>
                <tr>
                  <td colSpan={4} className="colspan-full">Features</td>
                </tr>
                <tr>
                  <td className="title" data-title="Features">Real-time team reports</td>
                  <td className="is-active" data-title="Free"><i className="las la-check" /></td>
                  <td className="is-active" data-title="Basic"><i className="las la-check" /></td>
                  <td className="is-active" data-title="Pro"><i className="las la-check" /></td>
                </tr>
                <tr>
                  <td className="title" data-title="Features">Easy-to-share results</td>
                  <td data-title="Free"><i className="las la-times" /></td>
                  <td className="is-active" data-title="Basic"><i className="las la-check" /></td>
                  <td className="is-active" data-title="Pro"><i className="las la-check" /></td>
                </tr>
                <tr>
                  <td className="title" data-title="Features">Team goal setting</td>
                  <td data-title="Free"><i className="las la-times" /></td>
                  <td className="is-active" data-title="Basic"><i className="las la-check" /></td>
                  <td className="is-active" data-title="Pro"><i className="las la-check" /></td>
                </tr>
                <tr>
                  <td className="title" data-title="Features">Manager learning center</td>
                  <td data-title="Free"><i className="las la-times" /></td>
                  <td data-title="Basic"><i className="las la-times" /></td>
                  <td className="is-active" data-title="Pro"><i className="las la-check" /></td>
                </tr>
                <tr>
                  <td className="title" data-title="Features">Industry benchmarking</td>
                  <td data-title="Free"><i className="las la-times" /></td>
                  <td data-title="Basic"><i className="las la-times" /></td>
                  <td className="is-active" data-title="Pro"><i className="las la-check" /></td>
                </tr>
                <tr>
                  <td colSpan={4} className="colspan-full">Security</td>
                </tr>
                <tr>
                  <td className="title" data-title="Features">Real-time team reports</td>
                  <td className="is-active" data-title="Free"><i className="las la-check" /></td>
                  <td className="is-active" data-title="Basic"><i className="las la-check" /></td>
                  <td className="is-active" data-title="Pro"><i className="las la-check" /></td>
                </tr>
                <tr>
                  <td className="title" data-title="Features">Easy-to-share results</td>
                  <td data-title="Free"><i className="las la-times" /></td>
                  <td className="is-active" data-title="Basic"><i className="las la-check" /></td>
                  <td className="is-active" data-title="Pro"><i className="las la-check" /></td>
                </tr>
                <tr>
                  <td className="title" data-title="Features">Team goal setting</td>
                  <td data-title="Free"><i className="las la-times" /></td>
                  <td className="is-active" data-title="Basic"><i className="las la-check" /></td>
                  <td className="is-active" data-title="Pro"><i className="las la-check" /></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </>
    )
}