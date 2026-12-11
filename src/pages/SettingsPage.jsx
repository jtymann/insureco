import React, { useState } from 'react';
import {
  Grid,
  Column,
  Tile,
  Heading,
  Tabs,
  TabList,
  Tab,
  TabPanels,
  TabPanel,
  TextInput,
  Button,
  Toggle,
  InlineNotification,
  RadioButtonGroup,
  RadioButton,
} from '@carbon/react';
import { Settings } from '@carbon/icons-react';
import { useTheme } from '../contexts/ThemeContext';
import './SettingsPage.scss';

const notificationOptions = [
  { id: 'billing', label: 'Billing reminders', defaultOn: true },
  { id: 'claims', label: 'Claim status updates', defaultOn: true },
  { id: 'renewals', label: 'Policy renewal notices', defaultOn: true },
  { id: 'marketing', label: 'Offers and news', defaultOn: false },
];

export default function SettingsPage() {
  const { isDark, setLightTheme, setDarkTheme } = useTheme();
  const [profile, setProfile] = useState({
    firstName: 'Alex',
    lastName: 'Morgan',
    email: 'alex.morgan@example.com',
    phone: '(555) 010-2030',
  });
  const [saved, setSaved] = useState(false);
  const [notifications, setNotifications] = useState(
    Object.fromEntries(notificationOptions.map((o) => [o.id, o.defaultOn]))
  );

  const updateProfile = (key) => (e) => {
    setSaved(false);
    setProfile((p) => ({ ...p, [key]: e.target.value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <Grid fullWidth className="settings-page">
      <Column lg={16} md={8} sm={4} className="page-header">
        <div className="header-text">
          <Settings size={32} className="page-icon" />
          <div>
            <Heading className="page-title">Settings</Heading>
            <p className="page-subtitle">Manage your profile, notifications and appearance</p>
          </div>
        </div>
      </Column>

      <Column lg={16} md={8} sm={4}>
        <Tile className="data-tile">
          <Tabs>
            <TabList aria-label="Settings sections">
              <Tab>Profile</Tab>
              <Tab>Notifications</Tab>
              <Tab>Appearance</Tab>
            </TabList>
            <TabPanels>
              <TabPanel>
                <form className="settings-form" onSubmit={handleSave}>
                  <TextInput id="first-name" labelText="First name" value={profile.firstName} onChange={updateProfile('firstName')} />
                  <TextInput id="last-name" labelText="Last name" value={profile.lastName} onChange={updateProfile('lastName')} />
                  <TextInput id="email" type="email" labelText="Email" value={profile.email} onChange={updateProfile('email')} />
                  <TextInput id="phone" type="tel" labelText="Phone" value={profile.phone} onChange={updateProfile('phone')} />
                  {saved && (
                    <div className="form-notification">
                      <InlineNotification
                        kind="success"
                        lowContrast
                        title="Profile saved"
                        subtitle="Your changes have been updated."
                        onCloseButtonClick={() => setSaved(false)}
                      />
                    </div>
                  )}
                  <div className="form-actions">
                    <Button type="submit" kind="primary">Save changes</Button>
                  </div>
                </form>
              </TabPanel>
              <TabPanel>
                <div className="toggle-list">
                  {notificationOptions.map((o) => (
                    <Toggle
                      key={o.id}
                      id={`notify-${o.id}`}
                      labelText={o.label}
                      labelA="Off"
                      labelB="On"
                      toggled={notifications[o.id]}
                      onToggle={(on) => setNotifications((n) => ({ ...n, [o.id]: on }))}
                    />
                  ))}
                </div>
              </TabPanel>
              <TabPanel>
                <RadioButtonGroup
                  legendText="Theme"
                  name="appearance"
                  valueSelected={isDark ? 'dark' : 'light'}
                  onChange={(value) => (value === 'dark' ? setDarkTheme() : setLightTheme())}
                >
                  <RadioButton id="theme-light" labelText="Light" value="light" />
                  <RadioButton id="theme-dark" labelText="Dark" value="dark" />
                </RadioButtonGroup>
              </TabPanel>
            </TabPanels>
          </Tabs>
        </Tile>
      </Column>
    </Grid>
  );
}
