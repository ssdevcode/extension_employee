// Copyright 2021-2023 Ellucian Company L.P. and its affiliates.

import React from 'react';
import { injectIntl, IntlProvider } from 'react-intl';
import PropTypes from 'prop-types';
//import { getMessages } from '../i18n/intlUtility';
import { getMessages } from '../i18n/intlUtility';

export function withIntl(WrappedComponent) {
    let InjectedComponent;

    class WithIntl extends React.Component {
        constructor(props) {
            super(props);
            InjectedComponent = injectIntl(WrappedComponent);
        }
        render() {
            //const { userInfo: { locale } } = this.props;

            // added code below 05/22/20254
            const { userInfo } = this.props;
            const locale = userInfo?.locale || 'en';

            return (
                <IntlProvider locale={locale} messages={getMessages(locale)}>
                    <InjectedComponent {...this.props} />
                </IntlProvider>
            );
        }
    }
    WithIntl.propTypes = {
        userInfo: PropTypes.object
    };

    // added 05/22/2025
    WithIntl.defaultProps = {
    userInfo: {
        locale: 'en'
    }
    };

    WithIntl.displayName = `WithIntl(${WrappedComponent.displayName})`;
    return WithIntl;
}
