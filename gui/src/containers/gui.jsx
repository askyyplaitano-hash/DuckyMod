/**
 * DuckyMod - Main GUI App
 * Layout: MenuBar | Blocks Editor | Stage
 */

import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';

import MenuBar     from '../components/menu-bar/menu-bar.jsx';
import BlocksPane  from '../components/blocks/blocks.jsx';
import StagePane   from '../components/stage/stage.jsx';
import SpritePane  from '../components/sprite-pane/sprite-pane.jsx';

import styles from './gui.css';

class GUI extends Component {
    constructor (props) {
        super(props);
        this.state = {
            projectTitle: 'DuckyMod Project',
            isLoading: false,
        };
        this.handleTitleChange = this.handleTitleChange.bind(this);
    }

    handleTitleChange (e) {
        this.setState({ projectTitle: e.target.value });
    }

    render () {
        const { vm } = this.props;
        const { projectTitle } = this.state;

        return (
            <div className={styles.guiWrapper}>
                {/* Top MenuBar */}
                <MenuBar
                    projectTitle={projectTitle}
                    onProjectTitleChange={this.handleTitleChange}
                    onClickNew={() => vm && vm.clear()}
                    onClickSave={() => console.log('save')}
                    onClickLoad={() => console.log('load')}
                    onClickShare={() => console.log('share')}
                />

                {/* Main editor area */}
                <div className={styles.editorArea}>
                    {/* Left: Blocks */}
                    <div className={styles.blocksWrapper}>
                        <BlocksPane vm={vm} />
                    </div>

                    {/* Right: Stage + Sprites */}
                    <div className={styles.stageColumn}>
                        <div className={styles.stageWrapper}>
                            <StagePane vm={vm} />
                        </div>
                        <div className={styles.spriteWrapper}>
                            <SpritePane vm={vm} />
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

GUI.propTypes = {
    vm: PropTypes.object,
};

const mapStateToProps = state => ({
    vm: state.scratchGui && state.scratchGui.vm,
});

export default connect(mapStateToProps)(GUI);
