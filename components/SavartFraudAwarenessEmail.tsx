import React from 'react';

// Professional Fraud Awareness Email for Savart
const SavartFraudAwarenessEmail = () => {
  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Important Security Alert - Protect Yourself from Fraud</title>
        <style>
          {`
            @media only screen and (max-width: 600px) {
              .container { width: 100% !important; max-width: 100% !important; }
              .mobile-padding { padding: 20px !important; }
              .mobile-text { font-size: 16px !important; line-height: 1.5 !important; }
              .mobile-title { font-size: 24px !important; line-height: 1.3 !important; }
              .mobile-button { display: block !important; width: 100% !important; margin: 10px 0 !important; text-align: center !important; }
              .mobile-image { width: 100% !important; height: auto !important; max-width: 100% !important; }
              .mobile-card { width: 100% !important; display: block !important; margin-bottom: 15px !important; }
              .mobile-table { width: 100% !important; }
              .mobile-td { display: block !important; width: 100% !important; padding: 10px 0 !important; }
            }
            @media only screen and (max-width: 480px) {
              .mobile-padding { padding: 15px !important; }
              .mobile-text { font-size: 14px !important; }
              .mobile-title { font-size: 20px !important; }
            }
            @media only screen and (max-width: 320px) {
              .mobile-padding { padding: 10px !important; }
              .mobile-text { font-size: 13px !important; }
              .mobile-title { font-size: 18px !important; }
            }
          `}
        </style>
      </head>
      <body style={{ 
        margin: 0, 
        padding: 0, 
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        backgroundColor: '#f8fafc',
        lineHeight: '1.6'
      }}>
        {/* Email Container */}
        <table 
          role="presentation" 
          cellSpacing="0" 
          cellPadding="0" 
          border="0" 
          width="100%"
          style={{ 
            backgroundColor: '#f8fafc',
            padding: '20px 0'
          }}
        >
          <tr>
            <td align="center">
              {/* Main Content Table */}
              <table 
                role="presentation" 
                cellSpacing="0" 
                cellPadding="0" 
                border="0" 
                width="600"
                class="container"
                style={{ 
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                  overflow: 'hidden',
                  maxWidth: '600px'
                }}
              >
                {/* Header Section */}
                <tr>
                  <td style={{ 
                    background: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%)',
                    padding: '40px 30px',
                    textAlign: 'center',
                    borderRadius: '16px 16px 0 0'
                  }}>
                    {/* Logo and Avatar */}
                    <div style={{ marginBottom: '25px' }}>
                      <img 
                        src="https://savart.com/wp-content/themes/digitalnests/assets/images/logo.png" 
                        alt="Savart Logo" 
                        width="180" 
                        height="50"
                        style={{ 
                          height: 'auto',
                          maxWidth: '180px',
                          marginBottom: '15px'
                        }}
                      />
                      
                      {/* Security Team Avatar */}
                      <div style={{ 
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: '15px'
                      }}>
                        <img 
                          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face&auto=format" 
                          alt="Security Team" 
                          width="60" 
                          height="60"
                          style={{ 
                            borderRadius: '50%',
                            border: '3px solid #ffffff',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
                          }}
                        />
                        <div style={{ marginLeft: '15px', textAlign: 'left' }}>
                          <div style={{ 
                            color: '#1e40af',
                            fontSize: '16px',
                            fontWeight: '700',
                            margin: '0'
                          }}>
                            Security Team
                          </div>
                          <div style={{ 
                            color: '#475569',
                            fontSize: '14px',
                            margin: '0'
                          }}>
                            Savart Protection
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Security Alert Badge */}
                    <div style={{ 
                      backgroundColor: 'rgba(239, 68, 68, 0.9)',
                      color: '#ffffff',
                      padding: '8px 20px',
                      borderRadius: '25px',
                      fontSize: '14px',
                      fontWeight: '700',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      display: 'inline-block',
                      marginBottom: '20px'
                    }}>
                      🚨 Security Alert
                    </div>
                    
                    {/* Main Headline */}
                    <h1 style={{ 
                      color: '#1e40af',
                      fontSize: '32px',
                      fontWeight: '800',
                      margin: '0 0 15px 0',
                      lineHeight: '1.2'
                    }} class="mobile-title">
                      Protect Yourself from Financial Fraud
                    </h1>
                    
                    <p style={{ 
                      color: '#475569',
                      fontSize: '18px',
                      margin: '0 0 25px 0',
                      lineHeight: '1.5',
                      fontWeight: '500'
                    }} class="mobile-text">
                      Essential security information to keep your investments safe
                    </p>
                  </td>
                </tr>

                {/* Urgent Notice Section */}
                <tr>
                  <td style={{ 
                    padding: '30px',
                    backgroundColor: '#fef2f2',
                    borderLeft: '5px solid #ef4444'
                  }} class="mobile-padding">
                    <table role="presentation" cellSpacing="0" cellPadding="0" border="0" width="100%">
                      <tr>
                        <td>
                          <h2 style={{ 
                            color: '#dc2626',
                            fontSize: '22px',
                            fontWeight: '700',
                            margin: '0 0 15px 0',
                            display: 'flex',
                            alignItems: 'center'
                          }}>
                            ⚠️ Important Notice
                          </h2>
                          <p style={{ 
                            color: '#7f1d1d',
                            fontSize: '16px',
                            margin: '0 0 15px 0',
                            lineHeight: '1.6'
                          }} class="mobile-text">
                            We've noticed an increase in fraudulent activities targeting investors. 
                            This email contains critical information to help you identify and avoid scams.
                          </p>
                          <p style={{ 
                            color: '#7f1d1d',
                            fontSize: '16px',
                            margin: '0',
                            lineHeight: '1.6',
                            fontWeight: '600'
                          }} class="mobile-text">
                            Please read this entire email carefully to protect your investments.
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                {/* Fraud Warning Images Section */}
                <tr>
                  <td style={{ padding: '40px 30px' }} class="mobile-padding">
                    <h2 style={{ 
                      color: '#1f2937',
                      fontSize: '26px',
                      fontWeight: '700',
                      textAlign: 'center',
                      margin: '0 0 30px 0'
                    }}>
                      🛡️ How to Identify Fraud
                    </h2>
                    
                    {/* Image 1 */}
                    <table role="presentation" cellSpacing="0" cellPadding="0" border="0" width="100%" style={{ marginBottom: '30px' }}>
                      <tr>
                        <td style={{ textAlign: 'center' }}>
                          <img 
                            src="https://i.ibb.co/N2Tqcpzw/1.png" 
                            alt="Fraud Warning Signs" 
                            width="100%"
                            style={{ 
                              maxWidth: '540px',
                              height: 'auto',
                              borderRadius: '12px',
                              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)'
                            }}
                            class="mobile-image"
                          />
                        </td>
                      </tr>
                    </table>

                    {/* Image 2 */}
                    <table role="presentation" cellSpacing="0" cellPadding="0" border="0" width="100%" style={{ marginBottom: '30px' }}>
                      <tr>
                        <td style={{ textAlign: 'center' }}>
                          <img 
                            src="https://i.ibb.co/LDCz6qW2/2.png" 
                            alt="Security Best Practices" 
                            width="100%"
                            style={{ 
                              maxWidth: '540px',
                              height: 'auto',
                              borderRadius: '12px',
                              boxShadow: '0 8px 25px rgba(0, 0, 0, 0.1)'
                            }}
                            class="mobile-image"
                          />
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                {/* Red Flags Section */}
                <tr>
                  <td style={{ 
                    padding: '40px 30px',
                    backgroundColor: '#f9fafb'
                  }} class="mobile-padding">
                    <h2 style={{ 
                      color: '#1f2937',
                      fontSize: '24px',
                      fontWeight: '700',
                      textAlign: 'center',
                      margin: '0 0 30px 0'
                    }}>
                      🚩 Red Flags to Watch For
                    </h2>
                    
                    <table role="presentation" cellSpacing="0" cellPadding="0" border="0" width="100%" class="mobile-table">
                      <tr>
                        <td width="50%" style={{ padding: '10px', verticalAlign: 'top' }} class="mobile-td">
                          <div style={{ 
                            backgroundColor: '#ffffff',
                            padding: '25px',
                            borderRadius: '12px',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                            height: '100%',
                            minHeight: '140px'
                          }} class="mobile-card">
                            <h3 style={{ 
                              color: '#dc2626',
                              fontSize: '18px',
                              fontWeight: '700',
                              margin: '0 0 15px 0',
                              display: 'flex',
                              alignItems: 'center'
                            }}>
                              ❌ Guaranteed Returns
                            </h3>
                            <p style={{ 
                              color: '#4b5563',
                              fontSize: '14px',
                              margin: '0',
                              lineHeight: '1.5'
                            }}>
                              No legitimate investment offers guaranteed profits. 
                              High returns always come with high risks.
                            </p>
                          </div>
                        </td>
                        <td width="50%" style={{ padding: '10px', verticalAlign: 'top' }} class="mobile-td">
                          <div style={{ 
                            backgroundColor: '#ffffff',
                            padding: '25px',
                            borderRadius: '12px',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                            height: '100%',
                            minHeight: '140px'
                          }} class="mobile-card">
                            <h3 style={{ 
                              color: '#dc2626',
                              fontSize: '18px',
                              fontWeight: '700',
                              margin: '0 0 15px 0',
                              display: 'flex',
                              alignItems: 'center'
                            }}>
                              ❌ Pressure Tactics
                            </h3>
                            <p style={{ 
                              color: '#4b5563',
                              fontSize: '14px',
                              margin: '0',
                              lineHeight: '1.5'
                            }}>
                              Scammers create urgency. Legitimate investments 
                              give you time to research and decide.
                            </p>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td width="50%" style={{ padding: '10px', verticalAlign: 'top' }} class="mobile-td">
                          <div style={{ 
                            backgroundColor: '#ffffff',
                            padding: '25px',
                            borderRadius: '12px',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                            height: '100%',
                            minHeight: '140px'
                          }} class="mobile-card">
                            <h3 style={{ 
                              color: '#dc2626',
                              fontSize: '18px',
                              fontWeight: '700',
                              margin: '0 0 15px 0',
                              display: 'flex',
                              alignItems: 'center'
                            }}>
                              ❌ Unregistered Advisors
                            </h3>
                            <p style={{ 
                              color: '#4b5563',
                              fontSize: '14px',
                              margin: '0',
                              lineHeight: '1.5'
                            }}>
                              Always verify credentials. Check if the advisor 
                              is registered with regulatory authorities.
                            </p>
                          </div>
                        </td>
                        <td width="50%" style={{ padding: '10px', verticalAlign: 'top' }} class="mobile-td">
                          <div style={{ 
                            backgroundColor: '#ffffff',
                            padding: '25px',
                            borderRadius: '12px',
                            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
                            height: '100%',
                            minHeight: '140px'
                          }} class="mobile-card">
                            <h3 style={{ 
                              color: '#dc2626',
                              fontSize: '18px',
                              fontWeight: '700',
                              margin: '0 0 15px 0',
                              display: 'flex',
                              alignItems: 'center'
                            }}>
                              ❌ Unusual Payment Methods
                            </h3>
                            <p style={{ 
                              color: '#4b5563',
                              fontSize: '14px',
                              margin: '0',
                              lineHeight: '1.5'
                            }}>
                              Be wary of requests for cryptocurrency, 
                              gift cards, or wire transfers to personal accounts.
                            </p>
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                {/* Safety Tips Section */}
                <tr>
                  <td style={{ padding: '40px 30px' }} class="mobile-padding">
                    <h2 style={{ 
                      color: '#1f2937',
                      fontSize: '24px',
                      fontWeight: '700',
                      textAlign: 'center',
                      margin: '0 0 30px 0'
                    }}>
                      ✅ How to Stay Safe
                    </h2>
                    
                    <table role="presentation" cellSpacing="0" cellPadding="0" border="0" width="100%">
                      <tr>
                        <td style={{ padding: '15px 0' }}>
                          <div style={{ 
                            display: 'flex',
                            alignItems: 'flex-start',
                            marginBottom: '20px'
                          }}>
                            <div style={{ 
                              backgroundColor: '#10b981',
                              color: '#ffffff',
                              width: '24px',
                              height: '24px',
                              borderRadius: '50%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '12px',
                              fontWeight: '700',
                              marginRight: '15px',
                              flexShrink: '0'
                            }}>
                              1
                            </div>
                            <div>
                              <h3 style={{ 
                                color: '#1f2937',
                                fontSize: '16px',
                                fontWeight: '600',
                                margin: '0 0 5px 0'
                              }}>
                                Verify Before You Invest
                              </h3>
                              <p style={{ 
                                color: '#6b7280',
                                fontSize: '14px',
                                margin: '0',
                                lineHeight: '1.5'
                              }}>
                                Always research the company, check regulatory registrations, 
                                and verify credentials before making any investment.
                              </p>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style={{ padding: '15px 0' }}>
                          <div style={{ 
                            display: 'flex',
                            alignItems: 'flex-start',
                            marginBottom: '20px'
                          }}>
                            <div style={{ 
                              backgroundColor: '#10b981',
                              color: '#ffffff',
                              width: '24px',
                              height: '24px',
                              borderRadius: '50%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '12px',
                              fontWeight: '700',
                              marginRight: '15px',
                              flexShrink: '0'
                            }}>
                              2
                            </div>
                            <div>
                              <h3 style={{ 
                                color: '#1f2937',
                                fontSize: '16px',
                                fontWeight: '600',
                                margin: '0 0 5px 0'
                              }}>
                                Use Official Channels
                              </h3>
                              <p style={{ 
                                color: '#6b7280',
                                fontSize: '14px',
                                margin: '0',
                                lineHeight: '1.5'
                              }}>
                                Only use official Savart website and mobile apps. 
                                Never trust investment opportunities from social media or unsolicited emails.
                              </p>
                            </div>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td style={{ padding: '15px 0' }}>
                          <div style={{ 
                            display: 'flex',
                            alignItems: 'flex-start',
                            marginBottom: '20px'
                          }}>
                            <div style={{ 
                              backgroundColor: '#10b981',
                              color: '#ffffff',
                              width: '24px',
                              height: '24px',
                              borderRadius: '50%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '12px',
                              fontWeight: '700',
                              marginRight: '15px',
                              flexShrink: '0'
                            }}>
                              3
                            </div>
                            <div>
                              <h3 style={{ 
                                color: '#1f2937',
                                fontSize: '16px',
                                fontWeight: '600',
                                margin: '0 0 5px 0'
                              }}>
                                Report Suspicious Activity
                              </h3>
                              <p style={{ 
                                color: '#6b7280',
                                fontSize: '14px',
                                margin: '0',
                                lineHeight: '1.5'
                              }}>
                                If you encounter any suspicious investment schemes, 
                                report them immediately to regulatory authorities and our support team.
                              </p>
                            </div>
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                {/* Official Apps Section */}
                <tr>
                  <td style={{ 
                    padding: '40px 30px',
                    backgroundColor: '#f0f9ff',
                    textAlign: 'center'
                  }} class="mobile-padding">
                    <h2 style={{ 
                      color: '#1e40af',
                      fontSize: '24px',
                      fontWeight: '700',
                      margin: '0 0 20px 0'
                    }}>
                      📱 Download Official Savart Apps
                    </h2>
                    <p style={{ 
                      color: '#1e40af',
                      fontSize: '16px',
                      margin: '0 0 30px 0',
                      fontWeight: '500'
                    }}>
                      Stay secure with our official mobile applications
                    </p>
                    
                    <table role="presentation" cellSpacing="0" cellPadding="0" border="0">
                      <tr>
                        <td style={{ padding: '0 10px' }}>
                          <a 
                            href="https://play.google.com/store/apps/details?id=com.savart.app"
                            style={{ 
                              display: 'inline-block',
                              backgroundColor: '#000000',
                              color: '#ffffff',
                              padding: '12px 24px',
                              borderRadius: '8px',
                              textDecoration: 'none',
                              fontWeight: '600',
                              fontSize: '14px'
                            }}
                            class="mobile-button"
                          >
                            📱 Google Play
                          </a>
                        </td>
                        <td style={{ padding: '0 10px' }}>
                          <a 
                            href="https://apps.apple.com/app/savart/id123456789"
                            style={{ 
                              display: 'inline-block',
                              backgroundColor: '#000000',
                              color: '#ffffff',
                              padding: '12px 24px',
                              borderRadius: '8px',
                              textDecoration: 'none',
                              fontWeight: '600',
                              fontSize: '14px'
                            }}
                            class="mobile-button"
                          >
                            🍎 App Store
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                {/* Contact & Support Section */}
                <tr>
                  <td style={{ 
                    padding: '40px 30px',
                    backgroundColor: '#1f2937',
                    textAlign: 'center',
                    borderRadius: '0 0 16px 16px'
                  }} class="mobile-padding">
                    <h2 style={{ 
                      color: '#ffffff',
                      fontSize: '22px',
                      fontWeight: '700',
                      margin: '0 0 20px 0'
                    }}>
                      🆘 Need Help?
                    </h2>
                    <p style={{ 
                      color: '#d1d5db',
                      fontSize: '16px',
                      margin: '0 0 25px 0',
                      lineHeight: '1.5'
                    }}>
                      If you have any questions or concerns about security, 
                      our support team is here to help.
                    </p>
                    
                    <table role="presentation" cellSpacing="0" cellPadding="0" border="0">
                      <tr>
                        <td style={{ padding: '0 10px' }}>
                          <a 
                            href="https://savart.com"
                            style={{ 
                              display: 'inline-block',
                              backgroundColor: '#3b82f6',
                              color: '#ffffff',
                              padding: '15px 30px',
                              borderRadius: '8px',
                              textDecoration: 'none',
                              fontWeight: '600',
                              fontSize: '16px'
                            }}
                            class="mobile-button"
                          >
                            🌐 Visit Savart.com
                          </a>
                        </td>
                        <td style={{ padding: '0 10px' }}>
                          <a 
                            href="mailto:support@savart.com"
                            style={{ 
                              display: 'inline-block',
                              backgroundColor: 'transparent',
                              color: '#ffffff',
                              padding: '15px 30px',
                              borderRadius: '8px',
                              textDecoration: 'none',
                              fontWeight: '600',
                              fontSize: '16px',
                              border: '2px solid #ffffff'
                            }}
                            class="mobile-button"
                          >
                            📧 Contact Support
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                {/* Footer */}
                <tr>
                  <td style={{ 
                    padding: '30px',
                    backgroundColor: '#f9fafb',
                    textAlign: 'center',
                    borderTop: '1px solid #e5e7eb'
                  }}>
                    <p style={{ 
                      color: '#6b7280',
                      fontSize: '12px',
                      margin: '0 0 15px 0',
                      lineHeight: '1.5'
                    }}>
                      This is an important security communication from Savart. 
                      Please do not ignore this message.
                    </p>
                    <p style={{ 
                      color: '#9ca3af',
                      fontSize: '11px',
                      margin: '0',
                      lineHeight: '1.4'
                    }}>
                      © 2024 Savart. All rights reserved.<br/>
                      This email was sent to help protect you from fraud. 
                      <a href="#" style={{ color: '#6b7280', textDecoration: 'none' }}>Unsubscribe</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  );
};

export default SavartFraudAwarenessEmail;
